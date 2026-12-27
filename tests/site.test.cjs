"use strict";
const assert=require("node:assert/strict");
const {lookup}=require("../docs/site.js");
for(const [j,y,status,text] of [
["Orchard",2019,"UNKNOWN"],["Orchard",2020,"FIXTURE_MATCH","vehicle means a bicycle."],
["Orchard",2024,"FIXTURE_MATCH","vehicle means a bicycle."],["Orchard",2025,"FIXTURE_MATCH","vehicle means a bicycle or cart."],
["Harbor",2022,"UNKNOWN"],["Harbor",2023,"FIXTURE_MATCH","vehicle means a boat."],
["Harbor",2025,"FIXTURE_MATCH","vehicle means a boat."],["Other",2025,"UNKNOWN"],["Orchard",NaN,"UNKNOWN"],["Orchard","2025","UNKNOWN"]
]){const r=lookup(j,y);assert.equal(r.status,status);if(text)assert.equal(r.text,text);}
const fs=require("node:fs"), html=fs.readFileSync(require("node:path").join(__dirname,"../docs/index.html"),"utf8"), script=fs.readFileSync(require("node:path").join(__dirname,"../docs/site.js"),"utf8");
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
for(const m of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(m[1]),"Missing anchor "+m[1]);
for(const m of html.matchAll(/for="([^"]+)"/g))assert.ok(ids.includes(m[1]),"Missing label target "+m[1]);
for(const m of script.matchAll(/getElementById\("([^"]+)"\)/g))assert.ok(ids.includes(m[1]),"Missing script target "+m[1]);
assert.ok(!/\b(fetch|XMLHttpRequest|localStorage|sessionStorage)\s*\(/.test(script));
assert.ok(!/<script[^>]+src="https?:/i.test(html));assert.ok(html.includes('lang="en"'));
console.log("10 fictional lookup cases and static anchor, label, script-target and dependency checks passed.");

require("./definition-resolver.test.cjs");
require("./jurisdiction-neutral-model-r001.test.cjs");
