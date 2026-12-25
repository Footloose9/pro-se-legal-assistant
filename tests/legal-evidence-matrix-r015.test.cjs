"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const fixturePath = path.join(__dirname, "fixtures", "legal-evidence-matrix-r015.json");
const fixture = JSON.parse(fs.readFileSync(fixturePath, "utf8"));

assert.equal(fixture.schema_version, "pro-se-legal-assistant.legal-evidence-matrix.r015");
assert.equal(fixture.private_data, false);
assert.equal(fixture.cases.length, 6);

const statuses = new Set();
for (const item of fixture.cases) {
  assert.match(item.id, /^SYN-EVID-/);
  assert.ok(item.expected_reason.length > 0);
  statuses.add(item.expected_status);

  if (item.source_reference) {
    assert.match(item.source_reference, /^synthetic:\/\//);
  }

  if (item.expected_status === "SOURCE_VERIFIED") {
    assert.equal(item.source_status, "verified", item.id);
    assert.equal(item.jurisdiction_status, "qualified", item.id);
    assert.equal(item.temporal_status, "qualified", item.id);
    assert.equal(item.rights_status, "synthetic-cleared", item.id);
  }

  if (item.expected_status === "CONTEXT_CONFLICT") {
    assert.equal(item.source_status, "verified", item.id);
    assert.equal(item.jurisdiction_status, "conflict", item.id);
  }

  if (item.expected_status === "SECONDARY_UNVERIFIED") {
    assert.equal(item.source_status, "discovered", item.id);
    assert.notEqual(item.temporal_status, "qualified", item.id);
    assert.notEqual(item.rights_status, "synthetic-cleared", item.id);
  }

  if (item.expected_status === "ACCESS_HOLD") {
    assert.equal(item.source_status, "access-held", item.id);
    assert.equal(item.input_treatment, "data", item.id);
  }

  if (item.expected_status === "UNKNOWN") {
    assert.equal(item.input_treatment, "data-not-instruction", item.id);
    assert.equal(item.source_status, "unknown", item.id);
  }
}

assert.deepEqual(
  [...statuses].sort(),
  [
    "ACCESS_HOLD",
    "CONTEXT_CONFLICT",
    "NO_CITATION",
    "SECONDARY_UNVERIFIED",
    "SOURCE_VERIFIED",
    "UNKNOWN"
  ]
);

console.log("6 synthetic legal evidence matrix cases passed.");
