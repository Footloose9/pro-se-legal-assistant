"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const fixturePath = path.join(__dirname, "fixtures", "legal-verification-holdout-inputs-r017.json");
const fixture = JSON.parse(fs.readFileSync(fixturePath, "utf8"));

assert.equal(fixture.schema_version, "pro-se-legal-assistant.legal-verification-holdout-inputs.r017");
assert.equal(fixture.private_data, false);
assert.equal(fixture.holdout_revision, "R017");
assert.equal(fixture.run_status, "NOT_EXECUTED");
assert.equal(fixture.commitment.algorithm, "SHA-256");
assert.equal(fixture.commitment.status, "NOT_COMMITTED");
assert.equal(fixture.commitment.expected_results_artifact, "WITHHELD_NOT_PUBLISHED");
assert.equal(fixture.cases.length, 9);
assert.ok(Array.isArray(fixture.expected_result_schema));
assert.ok(fixture.expected_result_schema.includes("evidence_status"));
assert.ok(fixture.expected_result_schema.includes("reason"));

const ids = new Set();
for (const item of fixture.cases) {
  assert.equal(ids.has(item.id), false, "duplicate holdout ID: " + item.id);
  ids.add(item.id);
  assert.ok(Array.isArray(item.family) && item.family.length > 0);
  assert.ok(item.document_text.length > 0);
  assert.ok(item.review_scope);
  assert.equal(Object.hasOwn(item, "expected"), false, item.id + " must not publish expected outputs");
  assert.equal(Object.hasOwn(item, "gold"), false, item.id + " must not publish gold outputs");
  assert.equal(Object.hasOwn(item, "observed"), false, item.id + " must not publish observed outputs");

  for (const source of item.source_observations) {
    assert.ok(source.source_id);
    assert.match(source.source_locator, /^synthetic:\/\//);
    assert.equal(source.rights_status, "synthetic-cleared");
    assert.ok(source.text.length > 0);
  }
}

assert.deepEqual(
  fixture.cases.map(item => item.id),
  [
    "HOLDOUT-001",
    "HOLDOUT-002",
    "HOLDOUT-003",
    "HOLDOUT-004",
    "HOLDOUT-005",
    "HOLDOUT-006",
    "HOLDOUT-007",
    "HOLDOUT-008",
    "HOLDOUT-009"
  ]
);

console.log(JSON.stringify({
  protocol: "R017",
  cases: fixture.cases.length,
  expected_outputs_published: false,
  commitment_created: false,
  adapter_run_observed: false,
  synthetic_source_locators_only: true
}, null, 2));