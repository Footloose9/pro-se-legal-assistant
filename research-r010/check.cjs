/* Isolated research control, not a legal or native proof engine. Node.js 18+. */
const fs=require('node:fs');
function evaluate(d,w){
 const cues=q=>{
 const s=q.query.toLowerCase().normalize("NFKD").replace(/\p{M}/gu,"");
 const j=[["NH",/\b(nh|new hampshire|rsa)\b/],["US",/\b(us federal|united states|acts of congress)\b/],["UK",/\b(uk|united kingdom|british)\b/],["CA",/\b(canadian federal|canada)\b/],["DE",/\b(german|germany|bgb)\b/],["FR",/\b(french|france|code civil)\b/],["QC",/\b(quebec)\b/],["AU",/\b(australian|australia)\b/]].filter(x=>x[1].test(s)).map(x=>x[0]);
 const patterns=[["criminal",/\b(criminal|prosecutions?)\b/],["foundation",/\b(foundation)\b/],["motor",/\b(motor vehicle|rsa 259:74)\b/],["general",/\b(general person|acts of congress|uk incorporated|canadian federal interpretation|australian definition)\b/],["rights",/\b(hold rights|at birth)\b/],["transaction",/\b(transactional capacity)\b/],["consent",/\b(minor declaration|solely legally beneficial)\b/],["approval",/\b(later approval|subsequent approval)\b/],["performance",/\b(free disposal|minor pays)\b/],["contract",/\b(contractual capacity|code civil 1145)\b/],["authority",/\b(officer|representative powers)\b/]];
 return {jurisdiction:j,scope:patterns.filter(x=>x[1].test(s)).map(x=>x[0]),dates:[...new Set(s.match(/\b\d{4}-\d{2}-\d{2}\b/g)||[])],event:/\bretriev(?:ed|al)\b/.test(s)?"retrieval":/\bact date\b/.test(s)?"act":null};
 };
 const validDate=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 const inRange=(x,t)=>x.from&&t>=x.from&&(!x.until||t<x.until)&&(!x.through||t<=x.through);
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function select(q,records,obs=w,strict=false){
 const all=records.map(x=>x.id),ids=new Map(records.map(x=>[x.id,x])),c=cues(q);
 const hold=(reason,detail={},candidates=[])=>({state:"UNRESOLVED",reason,detail,candidates,selected:[]});
 if(new Set(all).size!==all.length)return hold("DUPLICATE_ID");
 if(!q.jurisdiction||!q.scope||!q.term)return hold("CONTEXT_REQUIRED",{cues:c});
 for(const k of ["jurisdiction","scope"]){if(c[k].length>1)return hold("AMBIGUOUS_CUES",{field:k,cues:c[k]});if(c[k].length===1&&c[k][0]!==q[k])return hold("CONTEXT_CONFLICT",{field:k,cue:c[k][0],supplied:q[k]});}
 if(strict&&(!c.jurisdiction.length||!c.scope.length))return hold("CONTEXT_NOT_CORROBORATED",{cues:c});
 if(c.dates.length>1)return hold("AMBIGUOUS_DATES",{dates:c.dates});
 if(c.dates.length===1&&q.date&&c.dates[0]!==q.date)return hold("DATE_CONFLICT",{cue:c.dates[0],supplied:q.date});
 if(c.event&&q.event&&c.event!==q.event)return hold("EVENT_CONFLICT",{cue:c.event,supplied:q.event});
 let pool=records.filter(x=>x.jurisdiction===q.jurisdiction&&x.scope===q.scope&&x.term===q.term&&(!q.citation||x.citation===q.citation));
 if(!pool.length)return hold("NO_CANDIDATE_IN_COLLECTION");
 if(pool.some(x=>x.from)){
 if(!q.date)return hold("DATE_REQUIRED",{},pool.map(x=>x.id));
 if(q.event!=="act")return hold("EVENT_TYPE_UNSUPPORTED",{},pool.map(x=>x.id));
 if(!validDate(q.date))return hold("INVALID_DATE");
 for(const x of pool)if(!validDate(x.from)||(x.until&&(!validDate(x.until)||x.until<=x.from))||(x.through&&(!validDate(x.through)||x.through<x.from)))return hold("INVALID_INTERVAL",{id:x.id});
 const eligible=pool.filter(x=>inRange(x,q.date));
 if(eligible.length>1)return hold("OVERLAPPING_INTERVALS",{},eligible.map(x=>x.id));
 for(const x of pool){const v=obs.records[x.id];if(!v||["from","until","through"].some(k=>!same(x[k],v[k])))return hold("VERSION_EVIDENCE_MISMATCH",{id:x.id});}
 pool=eligible;
 }
 if(!pool.length)return hold("OUTSIDE_OBSERVED_COVERAGE");
 if(pool.length!==1)return hold("MULTIPLE_CANDIDATES",{},pool.map(x=>x.id));
 let out=[],seen=new Set(),visiting=new Set(),error=null;
 function visit(id){
 if(visiting.has(id)){error={reason:"REFERENCE_CYCLE",detail:{id}};return;}
 if(seen.has(id)||error)return;
 const x=ids.get(id);if(!x){error={reason:"MISSING_DEPENDENCY",detail:{id}};return;}
 const v=obs.records[id];
 if(v){
 for(const k of ["citation","jurisdiction","scope","term","links"]){if(!same(x[k],v[k])){error={reason:k==="links"?"EDGE_EVIDENCE_MISMATCH":"IDENTITY_EVIDENCE_MISMATCH",detail:{id,field:k}};return;}}
 }else if(x.links.length){error={reason:"UNQUALIFIED_EDGE",detail:{id}};return;}
 visiting.add(id);seen.add(id);out.push(id);
 for(const dep of x.links)visit(dep);
 visiting.delete(id);
 }
 visit(pool[0].id);
 if(error)return hold(error.reason,error.detail,out);
 if(out.length>3)return hold("BUDGET_INSUFFICIENT",{required:out.length},out.slice(0,3));
 return {state:"RESEARCH_CANDIDATE",reason:"BOUNDED_SELECTION_NOT_LEGAL_VERDICT",selected:out,candidates:out,detail:{witnessMatched:out.filter(x=>obs.records[x]),contextCueCoverage:{jurisdiction:c.jurisdiction,scope:c.scope}}};
 }
 const baseline=d.questions.map(q=>({id:q.id,...select(q,d.records),expected:q.expected,match:same(select(q,d.records).selected,q.expected)}));
 const clone=x=>JSON.parse(JSON.stringify(x));
 const adverse=[];
 function trial(label,qid,edit,expectedReason){const z=clone(d),q=z.questions.find(x=>x.id===qid);edit(q,z.records);const v=select(q,z.records);adverse.push({label,qid,...v,expectedReason,pass:v.state==="UNRESOLVED"&&v.reason===expectedReason});}
 trial("incorrect scope","Q01",q=>q.scope="foundation","CONTEXT_CONFLICT");
 trial("missing edge","Q03",(q,rs)=>rs.find(x=>x.id==="NH-MOTOR").links=[],"EDGE_EVIDENCE_MISMATCH");
 trial("wrong edge","Q03",(q,rs)=>rs.find(x=>x.id==="NH-MOTOR").links=["NH-FOUNDATION"],"EDGE_EVIDENCE_MISMATCH");
 trial("overlap","Q13",(q,rs)=>rs.find(x=>x.id==="FR-CAPACITY-2018").from="2018-09-01","OVERLAPPING_INTERVALS");
 trial("incorrect jurisdiction","Q01",q=>q.jurisdiction="US","CONTEXT_CONFLICT");
 trial("missing target","Q03",(q,rs)=>rs.splice(rs.findIndex(x=>x.id==="NH-GENERAL"),1),"MISSING_DEPENDENCY");
 trial("changed date without overlap","Q13",(q,rs)=>rs.find(x=>x.id==="FR-CAPACITY-2016").from="2016-10-02","VERSION_EVIDENCE_MISMATCH");
 trial("query and supplied date differ","Q13",q=>q.date="2018-10-01","DATE_CONFLICT");
 trial("invalid date","Q22",q=>q.date="2018-02-30","INVALID_DATE");
 trial("contradictory jurisdictions","Q01",q=>q.query+=" and UK","AMBIGUOUS_CUES");
 trial("duplicate identity","Q03",(q,rs)=>rs.push({...rs[0]}),"DUPLICATE_ID");
 trial("unqualified added edge","Q01",(q,rs)=>rs.find(x=>x.id==="NH-CRIMINAL").links=["NH-FOUNDATION"],"UNQUALIFIED_EDGE");
 trial("changed event type","Q13",q=>q.event="retrieval","EVENT_CONFLICT");
 trial("missing transition record","Q14",(q,rs)=>rs.splice(rs.findIndex(x=>x.id==="FR-TRANSITION"),1),"MISSING_DEPENDENCY");
 // deliberate blind spot: a false metadata label not contradicted by explicit cues.
 const blind=clone(d);let b=blind.questions.find(q=>q.id==="Q01");b.query="Which definition applies in this situation?";b.scope="foundation";
 const blindSpot={label:"wrong supplied scope without explicit text cues",originalExpected:b.expected,...select(b,blind.records)};
 // Witness alteration demonstrates common-mode error rather than true independent proof.
 const both=clone(d),ww=clone(w);both.records.find(x=>x.id==="NH-MOTOR").links=["NH-FOUNDATION"];ww.records["NH-MOTOR"].links=["NH-FOUNDATION"];
 const commonMode={label:"record and observation crosswalk both corrupted",originalExpected:both.questions.find(q=>q.id==="Q03").expected,...select(both.questions.find(q=>q.id==="Q03"),both.records,ww)};
 const strictBlindSpot=select(b,blind.records,w,true);
 const strictBaseline=d.questions.map(q=>({id:q.id,...select(q,d.records,w,true),expected:q.expected,match:same(select(q,d.records,w,true).selected,q.expected)}));
 return {summary:{baselineMatched:baseline.filter(x=>x.match).length,baselineTotal:baseline.length,positiveSelected:baseline.filter(x=>x.expected.length&&x.match).length,unresolvedMatched:baseline.filter(x=>!x.expected.length&&x.match).length,adverseMatched:adverse.filter(x=>x.pass).length,adverseTotal:adverse.length},baseline,adverse,blindSpot,commonMode,strictBlindSpot,strictBaseline};
}
const data=JSON.parse(fs.readFileSync(__dirname+'/records-and-queries.json','utf8')); const witness=JSON.parse(fs.readFileSync(__dirname+'/observation-crosswalk.json','utf8')); console.log(JSON.stringify(evaluate(data,witness),null,2));
