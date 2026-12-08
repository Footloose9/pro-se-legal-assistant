"""Bounded research control over manually reviewed source-derived records. No legal interpretation engine."""
import json, copy
from datetime import date
from pathlib import Path
D=json.loads(Path("records.json").read_text())
R={x["id"]:x for x in D["records"]}
def trace(records, start):
    path=[]; seen=set()
    while start:
        if start in seen:return {"state":"CYCLE","path":path}
        if start not in records:return {"state":"MISSING","path":path}
        seen.add(start); path.append(start)
        x=records[start];start=x.get("target") if x.get("relation")=="incorporates" else x.get("qualifier")
    return {"state":"OBSERVED_CHAIN","path":path}
def select(records, jurisdiction, event_type, when):
    if jurisdiction!="FR" or event_type!="juridical-act-concluded-or-established" or not when:return "UNRESOLVED_CONTEXT"
    try: t=date.fromisoformat(when)
    except ValueError:return "INVALID_DATE"
    tr=records.get("FR2018-287-16",{})
    if tr.get("event_type")!=event_type or tr.get("commencement")!="2018-10-01" or tr.get("target")!="FR1145-2018":return "UNRESOLVED_TRANSITION"
    candidates=[]
    for x in records.values():
        if x.get("work")!="FR1145" or x.get("jurisdiction")!=jurisdiction:continue
        if date.fromisoformat(x["from"])<=t and (not x.get("until") or t<date.fromisoformat(x["until"])) and (not x.get("observed_through") or t<=date.fromisoformat(x["observed_through"])):
            candidates.append(x["id"])
    return candidates[0] if len(candidates)==1 else "AMBIGUOUS" if candidates else "OUTSIDE_OBSERVED_COVERAGE"
checks=[]
def test(label, actual, expected):
    ok=actual==expected; checks.append(ok)
    print("LEGAL_CONTROL",json.dumps({"case":label,"actual":actual,"expected":expected,"pass":ok},sort_keys=True))
test("NH explicit chain",trace(R,"NH25974"),{"state":"OBSERVED_CHAIN","path":["NH25974","NH219","NH211"]})
test("NH permissive wording preserved",R["NH219"]["modality"],"permissive")
test("NH context exceptions retained",R["NH211"]["exceptions"],["manifest-legislative-intent","statutory-context"])
x=copy.deepcopy(R); del x["NH219"]
test("NH missing target",trace(x,"NH25974")["state"],"MISSING")
x=copy.deepcopy(R);x["NH219"]["qualifier"]="NH25974"
test("NH cycle",trace(x,"NH25974")["state"],"CYCLE")
kind="juridical-act-concluded-or-established"
for label,j,k,t,expected in [
("FR day before transition","FR",kind,"2018-09-30","FR1145-2016"),
("FR exact transition","FR",kind,"2018-10-01","FR1145-2018"),
("FR publication not commencement","FR",kind,"2018-04-21","FR1145-2016"),
("FR absent event date","FR",kind,None,"UNRESOLVED_CONTEXT"),
("FR wrong event type","FR","retrieval","2026-10-19","UNRESOLVED_CONTEXT"),
("FR wrong jurisdiction","NH",kind,"2018-10-01","UNRESOLVED_CONTEXT"),
("FR older than specimen","FR",kind,"2016-09-30","OUTSIDE_OBSERVED_COVERAGE"),
("FR beyond observed coverage","FR",kind,"2026-10-20","OUTSIDE_OBSERVED_COVERAGE"),
("FR invalid date","FR",kind,"2018-02-30","INVALID_DATE")]:
    test(label,select(R,j,k,t),expected)
x=copy.deepcopy(R); del x["FR2018-287-16"]
test("FR missing transition",select(x,"FR",kind,"2018-10-01"),"UNRESOLVED_TRANSITION")
x=copy.deepcopy(R);x["FR1145-2016"]["until"]="2018-10-02"
test("FR conflicting intervals",select(x,"FR",kind,"2018-10-01"),"AMBIGUOUS")
print("LEGAL_TOTAL",sum(checks),len(checks))
assert all(checks)
