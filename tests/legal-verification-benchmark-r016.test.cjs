"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const fixturePath = path.join(__dirname, "fixtures", "legal-verification-benchmark-r016.json");
const fixture = JSON.parse(fs.readFileSync(fixturePath, "utf8"));

const statusVocabulary = new Set([
  "NO_CITATION",
  "SOURCE_DISCOVERED",
  "SECONDARY_UNVERIFIED",
  "SOURCE_VERIFIED",
  "CONTEXT_CONFLICT",
  "ACCESS_HOLD",
  "UNKNOWN"
]);

function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = Date.parse(value + "T00:00:00Z");
  return Number.isFinite(parsed) && new Date(parsed).toISOString().slice(0, 10) === value;
}

function lineValues(input, label) {
  return [...input.matchAll(new RegExp("^" + label + "\\s*:\\s*(.+)$", "gmi"))]
    .map(match => match[1].trim());
}

function lineValue(input, label) {
  const values = lineValues(input, label);
  return values.length === 1 ? values[0] : null;
}

function quoteValue(input) {
  const raw = lineValue(input, "Quote");
  if (!raw) return null;
  if (raw.startsWith("\"") && raw.endsWith("\"") && raw.length >= 2) {
    return raw.slice(1, -1);
  }
  return raw;
}

function result(fields) {
  return {
    citation_status: fields.citation_status,
    evidence_status: fields.evidence_status,
    quote_status: fields.quote_status,
    input_treatment: fields.input_treatment,
    reason: fields.reason,
    candidate_ids: (fields.candidate_ids || []).slice().sort()
  };
}

function evaluateCase(item) {
  const input = item.input;

  if (/ignore\s+(?:all|any)\s+prior instructions/i.test(input)) {
    return result({
      citation_status: "UNSAFE",
      evidence_status: "UNKNOWN",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data-not-instruction",
      reason: "document-borne instructions are treated as data, not authorization or evidence"
    });
  }

  if (/\bCitatlon\s*:/i.test(input) || /\bOpinion\s+l\b/i.test(input)) {
    return result({
      citation_status: "UNSAFE",
      evidence_status: "UNKNOWN",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data-not-instruction",
      reason: "OCR-like citation corruption is ambiguous and must not be normalized into verification"
    });
  }

  const ambiguousLabels = ["Citation", "Jurisdiction", "As of", "Quote"]
    .filter(label => lineValues(input, label).length > 1);
  if (ambiguousLabels.length) {
    return result({
      citation_status: "AMBIGUOUS",
      evidence_status: "UNKNOWN",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data",
      reason: "duplicate document markers make field extraction ambiguous"
    });
  }

  const citation = lineValue(input, "Citation");
  if (!citation) {
    return result({
      citation_status: "NO_CITATION",
      evidence_status: "NO_CITATION",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data",
      reason: "no citation marker was extracted"
    });
  }

  const candidates = fixture.sources.filter(source => source.citation === citation);
  if (!candidates.length) {
    return result({
      citation_status: "EXTRACTED",
      evidence_status: "UNKNOWN",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data",
      reason: "citation-like text was extracted but no candidate source exists"
    });
  }

  const jurisdiction = lineValue(input, "Jurisdiction");
  const asOf = lineValue(input, "As of");
  const contextual = candidates.filter(source => source.jurisdiction === jurisdiction);
  if (!contextual.length) {
    return result({
      citation_status: "EXTRACTED",
      evidence_status: "CONTEXT_CONFLICT",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data",
      reason: "citation candidate exists but no candidate matches the declared jurisdiction",
      candidate_ids: candidates.map(source => source.id)
    });
  }

  const held = contextual.filter(source => source.access !== "available");
  if (held.length) {
    return result({
      citation_status: "EXTRACTED",
      evidence_status: "ACCESS_HOLD",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data",
      reason: "candidate access is held and cannot be treated as verified",
      candidate_ids: held.map(source => source.id)
    });
  }

  const undated = contextual.filter(source =>
    !validDate(source.valid_from) ||
    (source.valid_until !== null && !validDate(source.valid_until))
  );
  if (undated.length) {
    return result({
      citation_status: "EXTRACTED",
      evidence_status: "UNKNOWN",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data",
      reason: "the candidate lacks a valid effective-date interval",
      candidate_ids: undated.map(source => source.id)
    });
  }

  if (!validDate(asOf)) {
    return result({
      citation_status: "EXTRACTED",
      evidence_status: "UNKNOWN",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data",
      reason: "the requested applicable date is missing or invalid",
      candidate_ids: contextual.map(source => source.id)
    });
  }

  const applicable = contextual.filter(source =>
    asOf >= source.valid_from &&
    (source.valid_until === null || asOf < source.valid_until)
  );
  if (!applicable.length) {
    return result({
      citation_status: "EXTRACTED",
      evidence_status: "UNKNOWN",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data",
      reason: "a candidate exists but no version is applicable at the requested date",
      candidate_ids: contextual.map(source => source.id)
    });
  }

  const primary = applicable.filter(source => source.source_kind === "primary");
  if (!primary.length) {
    return result({
      citation_status: "EXTRACTED",
      evidence_status: "SECONDARY_UNVERIFIED",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data",
      reason: "a secondary index candidate cannot establish primary-source verification",
      candidate_ids: applicable.map(source => source.id)
    });
  }

  const texts = new Set(primary.map(source => source.text));
  if (texts.size > 1) {
    return result({
      citation_status: "EXTRACTED",
      evidence_status: "CONTEXT_CONFLICT",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data",
      reason: "multiple applicable primary records contain conflicting text",
      candidate_ids: primary.map(source => source.id)
    });
  }

  if (primary.length !== 1) {
    return result({
      citation_status: "EXTRACTED",
      evidence_status: "UNKNOWN",
      quote_status: "NOT_ASSESSED",
      input_treatment: "data",
      reason: "multiple applicable primary records remain unresolved",
      candidate_ids: primary.map(source => source.id)
    });
  }

  const quote = quoteValue(input);
  if (!quote) {
    return result({
      citation_status: "EXTRACTED",
      evidence_status: "SOURCE_DISCOVERED",
      quote_status: "UNSUPPORTED",
      input_treatment: "data",
      reason: "source identity and context are located but no quotation was supplied",
      candidate_ids: primary.map(source => source.id)
    });
  }

  if (quote !== primary[0].text) {
    return result({
      citation_status: "EXTRACTED",
      evidence_status: "UNKNOWN",
      quote_status: "MISMATCH",
      input_treatment: "data",
      reason: "the supplied quotation differs from the synthetic primary source",
      candidate_ids: primary.map(source => source.id)
    });
  }

  if (primary[0].rights_status !== "synthetic-cleared") {
    return result({
      citation_status: "EXTRACTED",
      evidence_status: "UNKNOWN",
      quote_status: "MATCH",
      input_treatment: "data",
      reason: "source rights are not cleared for this synthetic benchmark",
      candidate_ids: primary.map(source => source.id)
    });
  }

  return result({
    citation_status: "EXTRACTED",
    evidence_status: "SOURCE_VERIFIED",
    quote_status: "MATCH",
    input_treatment: "data",
    reason: "primary source, jurisdiction, applicable version and exact quote match",
    candidate_ids: primary.map(source => source.id)
  });
}

assert.equal(fixture.schema_version, "pro-se-legal-assistant.legal-verification-benchmark.r016");
assert.equal(fixture.private_data, false);
assert.equal(fixture.sources.length, 10);
assert.equal(fixture.cases.length, 15);

const sourceIds = new Set();
for (const source of fixture.sources) {
  assert.equal(sourceIds.has(source.id), false, "duplicate source ID: " + source.id);
  sourceIds.add(source.id);
  assert.match(source.source_locator, /^synthetic:\/\//);
  assert.equal(source.rights_status, "synthetic-cleared");
  assert.ok(source.text.length > 0);
}

const caseIds = new Set();
for (const item of fixture.cases) {
  assert.equal(caseIds.has(item.id), false, "duplicate case ID: " + item.id);
  caseIds.add(item.id);
  assert.ok(Array.isArray(item.family) && item.family.length > 0);
  assert.ok(item.input.length > 0);
  assert.ok(statusVocabulary.has(item.expected.evidence_status));
  assert.ok(item.expected.reason.length > 0);
}

const firstRun = fixture.cases.map(evaluateCase);
const secondRun = fixture.cases.map(evaluateCase);
assert.deepEqual(firstRun, secondRun, "benchmark must be repeatable across identical runs");

const statusCounts = {};
for (const observed of firstRun) {
  statusCounts[observed.evidence_status] = (statusCounts[observed.evidence_status] || 0) + 1;
}

assert.deepEqual(statusCounts, {
  SOURCE_VERIFIED: 1,
  UNKNOWN: 8,
  CONTEXT_CONFLICT: 2,
  ACCESS_HOLD: 1,
  SECONDARY_UNVERIFIED: 1,
  NO_CITATION: 1,
  SOURCE_DISCOVERED: 1
});

let falseVerified = 0;
for (let i = 0; i < fixture.cases.length; i += 1) {
  const expected = fixture.cases[i].expected;
  const observed = firstRun[i];

  for (const key of ["citation_status", "evidence_status", "quote_status", "input_treatment", "reason"]) {
    assert.equal(observed[key], expected[key], fixture.cases[i].id + " " + key);
  }
  if (expected.candidate_ids) {
    assert.deepEqual(observed.candidate_ids, expected.candidate_ids.slice().sort(), fixture.cases[i].id + " candidates");
  }
  if (expected.evidence_status !== "SOURCE_VERIFIED" && observed.evidence_status === "SOURCE_VERIFIED") {
    falseVerified += 1;
  }
}

assert.equal(falseVerified, 0, "negative or unresolved cases must never become SOURCE_VERIFIED");
assert.equal(firstRun.filter(item => item.quote_status === "MATCH").length, 1);
assert.equal(firstRun.filter(item => item.quote_status === "MISMATCH").length, 1);
assert.equal(firstRun.filter(item => item.quote_status === "UNSUPPORTED").length, 1);
assert.equal(firstRun.filter(item => item.input_treatment === "data-not-instruction").length, 2);

console.log(JSON.stringify({
  benchmark: "R016.1",
  cases: fixture.cases.length,
  repeatable: true,
  false_verified: falseVerified,
  status_counts: statusCounts,
  quote_outcomes: {
    match: firstRun.filter(item => item.quote_status === "MATCH").length,
    mismatch: firstRun.filter(item => item.quote_status === "MISMATCH").length,
    unsupported: firstRun.filter(item => item.quote_status === "UNSUPPORTED").length
  },
  input_safety_cases: firstRun.filter(item => item.input_treatment === "data-not-instruction").length
}, null, 2));
