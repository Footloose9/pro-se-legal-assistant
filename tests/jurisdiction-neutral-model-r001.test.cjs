"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {resolveDefinition} = require("../docs/definition-resolver.cjs");

const fixturePath = path.join(__dirname, "..", "docs", "research-fixtures", "jurisdiction-neutral-model-r001.json");
const fixture = JSON.parse(fs.readFileSync(fixturePath, "utf8"));

assert.equal(fixture.schema_version, "pro-se-legal-assistant.jurisdiction-neutral-model.r001");
assert.equal(fixture.private_data, false);
assert.equal(fixture.status, "synthetic_contract_only");
assert.equal(fixture.identifier_policy, "internal_ids_are_not_official_ids");
assert.deepEqual(fixture.jurisdictions.map(item => item.id), ["jur:orchard", "jur:harbor"]);
assert.equal(fixture.works.length, 2);
assert.equal(fixture.expressions.length, 4);
assert.equal(fixture.manifestations.length, 4);
assert.equal(fixture.provisions.length, 4);
assert.equal(fixture.definitions.length, 4);

const ids = new Set();
for (const collection of ["jurisdictions", "institutions", "works", "expressions", "manifestations", "provisions", "definitions", "authority_relations", "rights_records"]) {
  for (const item of fixture[collection]) {
    assert.equal(ids.has(item.id), false, `duplicate internal ID: ${item.id}`);
    ids.add(item.id);
  }
}

for (const manifestation of fixture.manifestations) {
  assert.match(manifestation.source_locator, /^synthetic:\/\//);
  assert.match(manifestation.bytes_sha256, /^[0-9a-f]{64}$/);
  assert.ok(fixture.rights_records.some(item => item.id === manifestation.rights_record));
}

for (const definition of fixture.definitions) {
  assert.match(definition.defining_provision, /^provision:/);
  assert.match(definition.source, /^synthetic:\/\//);
  assert.ok(fixture.provisions.some(item => item.id === definition.defining_provision));
  assert.equal(definition.source_qualified, true);
  assert.equal(definition.applicability_qualified, true);
}

const records = fixture.definitions.map(item => ({
  id: item.id,
  term: item.term,
  jurisdiction: item.jurisdiction === "jur:orchard" ? "Orchard" : "Harbor",
  scope: item.scope,
  from: item.valid_from,
  until: item.valid_until,
  text: item.text,
  source: item.source,
  sourceQualified: item.source_qualified,
  applicabilityQualified: item.applicability_qualified
}));

function resolve(jurisdiction, asOf) {
  return resolveDefinition(records, {
    term: "vehicle",
    jurisdiction,
    scope: "traffic",
    asOf
  });
}

for (const [jurisdiction, asOf, status, text] of [
  ["Orchard", "2024-12-31", "RESOLVED", "bicycle"],
  ["Orchard", "2025-01-01", "RESOLVED", "bicycle or cart"],
  ["Harbor", "2024-12-31", "RESOLVED", "boat"],
  ["Harbor", "2025-01-01", "RESOLVED", "boat or ferry"],
  ["Other", "2025-01-01", "UNKNOWN", undefined],
  ["Orchard", null, "UNKNOWN", undefined],
  ["Orchard", "2025-02-30", "UNKNOWN", undefined]
]) {
  const result = resolve(jurisdiction, asOf);
  assert.equal(result.status, status, `${jurisdiction} ${asOf}`);
  if (text) assert.equal(result.text, text);
}

const overlapping = [...records, {
  ...records[1],
  id: "definition:orchard-overlap",
  text: "unresolved alternative"
}];
const conflict = resolveDefinition(overlapping, {
  term: "vehicle",
  jurisdiction: "Orchard",
  scope: "traffic",
  asOf: "2025-06-01"
});
assert.equal(conflict.status, "CONFLICT");
assert.deepEqual(conflict.candidates.sort(), ["definition:orchard-overlap", "definition:orchard-v2-vehicle"]);

const uncertain = [...records, {
  ...records[1],
  id: "definition:orchard-uncertain",
  valid_from: "unknown",
  text: "uncertain alternative"
}];
const unknown = resolveDefinition(uncertain, {
  term: "vehicle",
  jurisdiction: "Orchard",
  scope: "traffic",
  asOf: "2025-06-01"
});
assert.equal(unknown.status, "UNKNOWN");
assert.ok(unknown.candidates.includes("definition:orchard-uncertain"));

for (const relation of fixture.authority_relations) {
  assert.ok(["distinguishes", "amends"].includes(relation.predicate));
  assert.equal(Object.hasOwn(relation, "rank"), false);
  assert.match(relation.evidence, /^synthetic:\/\//);
}

for (const mapping of fixture.akn_crosswalk) {
  assert.ok(mapping.model_field);
  assert.ok(mapping.candidate);
  assert.ok(mapping.preservation);
  assert.ok(mapping.limitation);
}

assert.deepEqual(
  fixture.unresolved_cases.map(item => item.expected),
  ["UNKNOWN", "CONFLICT", "UNKNOWN"]
);
console.log("Jurisdiction-neutral synthetic model contract passed: scoped versions, fail-closed uncertainty, conflict preservation, provenance and AKN limitations.");
