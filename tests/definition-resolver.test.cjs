"use strict";
const assert = require("node:assert/strict");
const {resolveDefinition: resolve} = require("../docs/definition-resolver.cjs");
const old = {id:"old", term:"vehicle", jurisdiction:"Orchard", scope:"traffic", from:"2020-01-01", until:"2025-01-01", text:"bicycle", source:"synthetic://old", sourceQualified:true, applicabilityQualified:true};
const next = {...old,id:"new",from:"2025-01-01",until:null,text:"bicycle or cart",source:"synthetic://new"};
const q = {term:"vehicle",jurisdiction:"Orchard",scope:"traffic",asOf:"2025-01-01"};
const rows = [old,next];
for (const [records, query, status, id] of [
  [rows,{...q,asOf:"2024-12-31"},"RESOLVED","old"],
  [rows,q,"RESOLVED","new"],
  [rows,{...q,asOf:"2019-12-31"},"UNKNOWN"],
  [rows,{...q,asOf:null},"UNKNOWN"],
  [rows,{...q,asOf:"2025-02-30"},"UNKNOWN"],
  [rows,{...q,jurisdiction:"Harbor"},"UNKNOWN"],
  [rows,{...q,scope:"tax"},"UNKNOWN"],
  [[...rows,{...next,id:"foreign",jurisdiction:"Harbor",text:"boat"}],q,"RESOLVED","new"],
  [[...rows,{...next,id:"conflict",text:"boat"}],q,"CONFLICT"],
  [[...rows,{...next,id:"translation",sourceQualified:false}],q,"UNKNOWN"],
  [[...rows,{...next,id:"retroactive",applicabilityQualified:false}],q,"UNKNOWN"],
  [[...rows,{...next,id:"duplicate-text"}],q,"UNKNOWN"],
  [[...rows,next],q,"UNKNOWN"],
  [[...rows,{...next,id:"invalid",from:"unknown"}],q,"UNKNOWN"],
  [[next,old],q,"RESOLVED","new"],
  [[],q,"UNKNOWN"]
]) {
  const result = resolve(records,query);
  assert.equal(result.status,status);
  if (id) assert.equal(result.id,id);
  else assert.equal(result.text,undefined);
}
console.log("16 synthetic scoped definition cases passed.");
