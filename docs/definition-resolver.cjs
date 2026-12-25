"use strict";

// Exact scope matching only. Dates are civil ISO dates, intervals [from, until).
// Qualification is supplied evidence, not an authentication claim by this module.
function date(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const ms = Date.parse(value);
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === value;
}
function nonempty(value) {
  return typeof value === "string" && value.trim().length > 0;
}
function resolveDefinition(records, query) {
  const unknown = (reason, candidates = []) => ({status: "UNKNOWN", reason, candidates});
  if (!query || !["term", "jurisdiction", "scope"].every(k => nonempty(query[k])) || !date(query.asOf))
    return unknown("incomplete-query");
  if (!Array.isArray(records)) return unknown("missing-corpus");
  const applicable = [], unresolved = [], ids = new Set();
  for (const row of records) {
    if (!row || !["term", "jurisdiction", "scope"].every(k => nonempty(row[k])))
      return unknown("malformed-corpus");
    if (!["term", "jurisdiction", "scope"].every(k => row[k] === query[k])) continue;
    if (!nonempty(row.id) || ids.has(row.id)) return unknown("ambiguous-source-identity");
    ids.add(row.id);
    if (!date(row.from) || !(row.until === null || (date(row.until) && row.until > row.from))) {
      unresolved.push(row.id);
      continue;
    }
    if (query.asOf < row.from || (row.until !== null && query.asOf >= row.until)) continue;
    if (row.sourceQualified !== true || row.applicabilityQualified !== true || !nonempty(row.text) || !nonempty(row.source))
      unresolved.push(row.id);
    else applicable.push(row);
  }
  const candidates = applicable.map(row => row.id).concat(unresolved).sort();
  if (new Set(applicable.map(row => row.text)).size > 1)
    return {status: "CONFLICT", reason: "distinct-qualified-texts", candidates};
  if (unresolved.length) return unknown("unqualified-candidate", candidates);
  if (applicable.length !== 1) return unknown(applicable.length ? "multiple-source-identities" : "no-applicable-source", candidates);
  const {id, text, source} = applicable[0];
  return {status: "RESOLVED", id, text, source, candidates};
}
module.exports = {resolveDefinition};
