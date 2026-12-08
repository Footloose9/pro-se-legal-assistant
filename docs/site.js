"use strict";
// Fixed, fictional records. No network, storage, or user case inputs.
(function(root){
const records=Object.freeze([
Object.freeze({jurisdiction:"Orchard",from:2020,to:2024,source:"Rule 1",text:"vehicle means a bicycle."}),
Object.freeze({jurisdiction:"Orchard",from:2025,to:Infinity,source:"Rule 1",text:"vehicle means a bicycle or cart."}),
Object.freeze({jurisdiction:"Harbor",from:2023,to:Infinity,source:"Rule 7",text:"vehicle means a boat."})
]);
function lookup(jurisdiction,year){
 if(!Number.isInteger(year))return {status:"UNKNOWN"};
 const found=records.filter(r=>r.jurisdiction===jurisdiction&&r.from<=year&&year<=r.to);
 if(found.length!==1)return {status:found.length?"CONFLICT":"UNKNOWN"};
 return {status:"FIXTURE_MATCH",source:found[0].source,text:found[0].text,from:found[0].from,to:found[0].to};
}
if(typeof module==="object"&&module.exports)module.exports={lookup};
if(!root.document)return;
const d=root.document, kind=d.getElementById("kind"), sources=Array.from(d.querySelectorAll(".source"));
function filter(){let count=0;sources.forEach(s=>{s.hidden=kind.value!=="All"&&s.dataset.kind!==kind.value;if(!s.hidden)count++;});d.getElementById("count").textContent=count+" resources shown";}
kind.addEventListener("change",filter);d.getElementById("filters").hidden=false;filter();
const j=d.getElementById("jurisdiction"), y=d.getElementById("year");
function display(){const r=lookup(j.value,Number(y.value));d.getElementById("result").textContent=r.status==="FIXTURE_MATCH"?"FICTIONAL MATCH · "+j.value+", "+r.source+" ("+r.from+"–"+(r.to===Infinity?"present in fixture":r.to)+"): "+r.text:r.status+" · No unique applicable record in this fixture.";}
j.addEventListener("change",display);y.addEventListener("change",display);d.getElementById("demo-controls").hidden=false;display();d.getElementById("demo-fallback").hidden=true;
const copy=d.getElementById("copy"), status=d.getElementById("copy-status"), prompt=d.getElementById("prompt");
if(root.navigator&&root.navigator.clipboard){d.getElementById("copy-wrap").hidden=false;copy.addEventListener("click",async()=>{try{await root.navigator.clipboard.writeText(prompt.value);status.textContent="Public prompt copied.";}catch{prompt.focus();prompt.select();status.textContent="Clipboard unavailable. Copy the selected text manually.";}});}
})(typeof globalThis!=="undefined"?globalThis:this);
