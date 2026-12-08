/* Public research control only; Node.js 18+; no dependencies. */
const fs = require('node:fs');
function run(d){
 const tokenize=s=>s.toLowerCase().normalize("NFKD").replace(/\p{M}/gu,"").match(/[\p{L}\p{N}]+/gu)||[];
 const docs=d.records.map(x=>({...x,tokens:tokenize([x.jurisdiction,x.scope,x.term,x.citation,x.summary].join(" "))}));
 const avg=docs.reduce((n,x)=>n+x.tokens.length,0)/docs.length,df=new Map();
 for(const x of docs)for(const t of new Set(x.tokens))df.set(t,(df.get(t)||0)+1);
 const rank=(q,rs)=>rs.map(x=>{let score=0;for(const t of new Set(tokenize(q.query))){const f=x.tokens.filter(v=>v===t).length;if(f)score+=Math.log(1+(docs.length-(df.get(t)||0)+.5)/((df.get(t)||0)+.5))*f*2.2/(f+1.2*(.25+.75*x.tokens.length/avg));}return {id:x.id,score}}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).map(x=>x.id);
 const byId=new Map(docs.map(x=>[x.id,x]));
 const exact=q=>q.citation?docs.filter(x=>x.citation===q.citation).map(x=>x.id).slice(0,3):[];
 const scoped=q=>{
 if(!q.jurisdiction||!q.scope||!q.term)return [];
 let rs=docs.filter(x=>x.jurisdiction===q.jurisdiction&&x.scope===q.scope&&x.term===q.term);
 if(rs.some(x=>x.from)){if(!q.date||q.event!=="act"||!/^\d{4}-\d{2}-\d{2}$/.test(q.date))return [];rs=rs.filter(x=>x.from&&q.date>=x.from&&(!x.until||q.date<x.until)&&(!x.through||q.date<=x.through));}
 if(q.citation)rs=rs.filter(x=>x.citation===q.citation);
 if(!rs.length)return [];return (q.citation?rs.map(x=>x.id):rank(q,rs)).slice(0,3);
 };
 const expanded=q=>{let out=scoped(q);for(let i=0;i<out.length&&out.length<3;i++){for(const link of byId.get(out[i])?.links||[]){if(out.length===3)break;if(byId.has(link)&&!out.includes(link))out.push(link)}}return out;};
 const methods={exact,lexical:q=>rank(q,docs).slice(0,3),scoped,expanded};
 let results=[];
 for(const q of d.questions)for(const [method,fn] of Object.entries(methods)){
 let got=fn(q),expected=q.expected, hits=got.filter(x=>expected.includes(x)).length;
 results.push({id:q.id,method,got,expected,top1:expected.length?got[0]===expected[0]:null,recall:expected.length?hits/expected.length:null,complete:expected.length?hits===expected.length:null,abstain:!expected.length?got.length===0:null,wrongCandidates:got.filter(x=>!expected.includes(x)).length});
 }
 let summary={};for(const method of Object.keys(methods)){let rows=results.filter(x=>x.method===method),positive=rows.filter(x=>x.expected.length),negative=rows.filter(x=>!x.expected.length);summary[method]={positive:positive.length,top1:positive.filter(x=>x.top1).length,complete:positive.filter(x=>x.complete).length,meanRecall:positive.reduce((s,x)=>s+x.recall,0)/positive.length,negative:negative.length,abstained:negative.filter(x=>x.abstain).length,wrongCandidates:rows.reduce((s,x)=>s+x.wrongCandidates,0)}}
 return {summary,results};
}
const data=JSON.parse(fs.readFileSync(__dirname+'/records-and-queries.json','utf8'));
console.log(JSON.stringify(run(data),null,2));

// Adversarial metadata controls: retain original expected answers.
function challenge(label,change,qid){
 const d=JSON.parse(JSON.stringify(data));change(d);
 const result=run(d).results.find(x=>x.id===qid&&x.method==='expanded');
 console.log('ADVERSE',JSON.stringify({label,...result}));
}
challenge('incorrect scope supplied',d=>d.questions.find(q=>q.id==='Q01').scope='foundation','Q01');
challenge('missing reference edge',d=>d.records.find(x=>x.id==='NH-MOTOR').links=[],'Q03');
challenge('incorrect reference edge',d=>d.records.find(x=>x.id==='NH-MOTOR').links=['NH-FOUNDATION'],'Q03');
challenge('incorrect historical interval',d=>d.records.find(x=>x.id==='FR-CAPACITY-2018').from='2018-09-01','Q13');
challenge('wrong jurisdiction supplied',d=>d.questions.find(q=>q.id==='Q01').jurisdiction='US','Q01');
