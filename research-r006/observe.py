"""Direct-source observation, not a legal interpretation engine. No raw pages published."""
import hashlib, json, re, urllib.request, urllib.parse, copy
from lxml import html
from datetime import datetime, timezone
from collections import Counter

SOURCES=[
("NH25974","https://gc.nh.gov/rsa/html/XXI/259/259-74.htm","NH","259:74"),
("NH219","https://gc.nh.gov/rsa/html/I/21/21-9.htm","NH","21:9"),
("NH211","https://gc.nh.gov/rsa/html/I/21/21-1.htm","NH","21:1"),
("DE1","https://www.gesetze-im-internet.de/bgb/__1.html","DE","1"),
("DE106","https://www.gesetze-im-internet.de/bgb/__106.html","DE","106"),
("DE107","https://www.gesetze-im-internet.de/bgb/__107.html","DE","107")]
def emit(label,**data): print(label,json.dumps(data,ensure_ascii=True,sort_keys=True),flush=True)
def sha(b): return hashlib.sha256(b).hexdigest()
def norm(s): return " ".join(s.split())
def extract(raw,system,section):
    root=html.fromstring(raw,parser=html.HTMLParser(no_network=True))
    if system=="NH":
        heading=root.xpath("//h3")
        nodes=root.xpath("//codesect")
        note=root.xpath("//sourcenote")
        expected="Section "+section
    else:
        heading=root.xpath("//span[contains(concat(' ',normalize-space(@class),' '),' jnenbez ')]")
        nodes=root.xpath("//div[contains(concat(' ',normalize-space(@class),' '),' jurAbsatz ')]")
        note=[]
        expected="\u00a7 "+section
    if len(heading)!=1 or norm(heading[0].text_content())!=expected: raise ValueError("heading identity mismatch")
    if len(nodes)!=1: raise ValueError("operative text node missing or ambiguous")
    body=norm(nodes[0].text_content())
    if not body or "\ufffd" in body: raise ValueError("empty or replacement-character text")
    return {"text":body,"heading":expected,"note":norm(note[0].text_content()) if len(note)==1 else None}
def markers(key,body):
    if key=="NH25974":
        return {"references":re.findall(r"\bRSA\s+(\d+:\d+)\b",body),"incorporation_phrase":bool(re.search(r"\bshall mean the same as provided in\b",body,re.I))}
    if key=="NH219":
        return {"permissive":bool(re.search(r"\bmay extend and be applied\b",body,re.I)),"mandatory":bool(re.search(r"\bshall extend and be applied\b",body,re.I))}
    if key=="NH211":
        return {"legislative_intent": "manifest intent of the legislature" in body,"statutory_context":"repugnant to the context" in body,"exception_marker":"unless" in body}
    if key=="DE1":
        return {"rights_capacity":"Rechtsf\u00e4higkeit" in body,"birth_boundary":"Vollendung der Geburt" in body}
    if key=="DE106":
        return {"transaction_capacity":"Gesch\u00e4ftsf\u00e4higkeit" in body,"limited":"beschr\u00e4nkt" in body,"age_marker":"siebente Lebensjahr" in body,"range":re.findall(r"\u00a7\u00a7\s*(\d+)\s+bis\s+(\d+)",body)}
    if key=="DE107":
        return {"consent":"Einwilligung seines gesetzlichen Vertreters" in body,"negated_benefit":"nicht lediglich einen rechtlichen Vorteil" in body}
EXPECTED={
"NH25974":{"references":["21:9"],"incorporation_phrase":True},
"NH219":{"permissive":True,"mandatory":False},
"NH211":{"legislative_intent":True,"statutory_context":True,"exception_marker":True},
"DE1":{"rights_capacity":True,"birth_boundary":True},
"DE106":{"transaction_capacity":True,"limited":True,"age_marker":True,"range":[("107","113")]},
"DE107":{"consent":True,"negated_benefit":True}}
# Expected markers from prior official-source reading; not independent blind review.
results={}; failures=[]
for key,url,system,section in SOURCES:
    try:
        req=urllib.request.Request(url,headers={"User-Agent":"OpenLegalBrain-research/0.1 (bounded public source verification)"})
        with urllib.request.urlopen(req,timeout=20) as f:
            final=f.geturl(); status=f.status; mime=f.headers.get("Content-Type","")
            if urllib.parse.urlsplit(final).hostname!=urllib.parse.urlsplit(url).hostname: raise ValueError("redirect host differs")
            raw=f.read(512001)
        if len(raw)>512000 or status!=200 or "html" not in mime.lower(): raise ValueError("unexpected response")
        x=extract(raw,system,section); found=markers(key,x["text"])
        emit("SOURCE",id=key,url=url,final=final,status=status,mime=mime,bytes=len(raw),sha256=sha(raw),normalized_text_sha256=sha(x["text"].encode()),normalized_chars=len(x["text"]),heading=x["heading"],source_note_present=bool(x["note"]),observed_utc=datetime.now(timezone.utc).isoformat(),markers=found,expected_match=found==EXPECTED[key])
        results[key]=x
        if found!=EXPECTED[key]: failures.append(key+":marker mismatch")
    except Exception as e:
        emit("SOURCE_FAILURE",id=key,url=url,error=type(e).__name__+": "+str(e));failures.append(key)
# Negative controls only on observed text. No source claims inferred from absent pages.
checks=[]
def check(name,actual,expected):
    ok=actual==expected;checks.append(ok);emit("CONTROL",name=name,pass_=ok,actual=actual,expected=expected)
if "NH25974" in results:
    check("changed reference detected",markers("NH25974",results["NH25974"]["text"].replace("RSA 21:9","RSA 21:8"))==EXPECTED["NH25974"],False)
if "NH219" in results:
    check("may to shall detected",markers("NH219",results["NH219"]["text"].replace("may extend","shall extend"))==EXPECTED["NH219"],False)
if "NH211" in results:
    check("removed context detected",markers("NH211",results["NH211"]["text"].replace("repugnant to the context","consistent with the context"))==EXPECTED["NH211"],False)
if "DE106" in results:
    check("changed range detected",markers("DE106",results["DE106"]["text"].replace("107 bis 113","107 bis 112"))==EXPECTED["DE106"],False)
if "DE107" in results:
    check("lost negation detected",markers("DE107",results["DE107"]["text"].replace("nicht lediglich","lediglich"))==EXPECTED["DE107"],False)
emit("TOTAL",sources=len(results),expected_sources=len(SOURCES),failures=failures,controls_pass=sum(checks),controls_total=len(checks))
