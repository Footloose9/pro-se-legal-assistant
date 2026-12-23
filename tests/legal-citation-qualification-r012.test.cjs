"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const fixturePath = path.join(__dirname, "fixtures", "legal-citation-qualification-r012.json");
const fixture = JSON.parse(fs.readFileSync(fixturePath, "utf8"));

assert.equal(fixture.schema_version, "pro-se-legal-assistant.citation-qualification-fixture.r012");
assert.equal(fixture.private_data, false);
assert.equal(fixture.cases.length, 6);

const statuses = new Set();
for (const item of fixture.cases) {
  assert.match(item.id, /^SYN-/);
  assert.ok(item.text.length > 0);
  assert.ok(item.expected_reason.length > 0);
  statuses.add(item.expected_status);

  if (item.source_reference) {
    assert.match(item.source_reference, /^https:\/\//);
  }

  if (!item.citation_extracted) {
    assert.equal(item.source_discovered, false, item.id);
    assert.equal(item.source_verified, false, item.id);
    assert.equal(item.jurisdiction_qualified, false, item.id);
    assert.equal(item.expected_status, "NO_CITATION", item.id);
  }

  if (item.expected_status === "PARSED_ONLY") {
    assert.equal(item.citation_extracted, true, item.id);
    assert.equal(item.source_discovered, false, item.id);
    assert.equal(item.source_verified, false, item.id);
    assert.equal(item.jurisdiction_qualified, false, item.id);
  }

  if (item.expected_status === "SOURCE_DISCOVERED") {
    assert.equal(item.source_discovered, true, item.id);
    assert.equal(item.source_verified, false, item.id);
    assert.equal(item.jurisdiction_qualified, false, item.id);
  }

  if (item.expected_status === "CONTEXT_CONFLICT") {
    assert.equal(item.source_verified, true, item.id);
    assert.equal(item.jurisdiction_qualified, false, item.id);
  }

  if (item.expected_status === "SECONDARY_UNVERIFIED") {
    assert.equal(item.source_discovered, true, item.id);
    assert.equal(item.source_verified, false, item.id);
    assert.equal(item.jurisdiction_qualified, false, item.id);
  }

  if (item.expected_status === "ACCESS_HOLD") {
    assert.equal(item.source_discovered, true, item.id);
    assert.equal(item.source_verified, false, item.id);
    assert.equal(item.jurisdiction_qualified, false, item.id);
    assert.match(item.source_reference, /pacer\.uscourts\.gov/);
  }
}

assert.deepEqual(
  [...statuses].sort(),
  [
    "ACCESS_HOLD",
    "CONTEXT_CONFLICT",
    "NO_CITATION",
    "PARSED_ONLY",
    "SECONDARY_UNVERIFIED",
    "SOURCE_DISCOVERED"
  ]
);

console.log("6 synthetic citation/source qualification cases passed.");
