"""Isolated public research harness. Fictional source only; no application implementation."""
import copy, hashlib, pathlib, sys, json, urllib.request
from lxml import etree as E
from cobalt import Act
from cobalt.schemas import validate
import cobalt, bluebell
from bluebell.parser import AkomaNtosoParser
from cobalt.uri import FrbrUri

BASE = "https://docs.oasis-open.org/legaldocml/akn-core/v2.0/os/part2-specs/schemas/"
N = {"a": "http://docs.oasis-open.org/legaldocml/ns/akn/3.0", "r": "urn:example:open-legal-research"}
P = E.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
def emit(key, **v):
    print(key, json.dumps(v, ensure_ascii=True, sort_keys=True), flush=True)
def digest(b):
    return hashlib.sha256(b).hexdigest()
for name in ("akomantoso30.xsd", "xml.xsd"):
    with urllib.request.urlopen(BASE+name, timeout=35) as f:
        b = f.read()
    pathlib.Path(name).write_bytes(b)
    emit("SCHEMA", name=name, bytes=len(b), sha256=digest(b), normalized_sha256=digest(b.decode("utf-8").rstrip().replace("\r\n","\n").encode()))
s = E.XMLSchema(E.parse("akomantoso30.xsd", P))
emit("ENV", python=sys.version, lxml=E.LXML_VERSION, libxml=E.LIBXML_VERSION, cobalt=cobalt.__version__, bluebell=getattr(bluebell,"__version__","unknown"))
raw = pathlib.Path("specimen.xml").read_bytes()
root = E.fromstring(raw,P)
def check(label,x):
    ok=s.validate(x)
    emit("VALIDATION", case=label, official=ok, errors=[str(e) for e in s.error_log][:8])
    try:
        a=Act(E.tostring(x))
        for strict in (True,False):
            good,errors=validate(a,strict=strict)
            emit("COBALT_VALIDATION",case=label,strict=strict,valid=good,errors=[str(e) for e in errors][:8])
    except Exception as e: emit("COBALT_EXCEPTION",case=label,error=repr(e))
    return ok
positive=check("complex_definition",root)
old=copy.deepcopy(root)
node=old.xpath("//a:analysis",namespaces=N)[0];node.getparent().remove(node)
for x in old.xpath("//a:defBody",namespaces=N): x.tag="{"+N["a"]+"}span"
check("legacy_control",old)
for label,xpath,action in [
    ("missing_required_href","//a:definitionBody","delete_href"),
    ("dangling_reference","//a:definitionBody","bad_href"),
    ("duplicate_eid","//a:p[@eId='p2']","duplicate"),
    ("scope_removed","//a:scope","remove"),
]:
    x=copy.deepcopy(root); n=x.xpath(xpath,namespaces=N)[0]
    if action=="delete_href":del n.attrib["href"]
    if action=="bad_href":n.set("href","#missing")
    if action=="duplicate":n.set("eId","p1")
    if action=="remove":n.getparent().remove(n)
    check(label,x)
    ids=set(x.xpath("//@eId")); refs=x.xpath("//a:definitionHead/@href|//a:definitionBody/@href|//a:ref/@href",namespaces=N)
    emit("REFERENCE_CONTROL",case=label,unresolved=[q for q in refs if q.startswith("#") and q[1:] not in ids])
def fields(x):
    return {"text":"".join(x.xpath("//a:p[@eId='p1']",namespaces=N)[0].itertext()) if x.xpath("//a:p[@eId='p1']",namespaces=N) else None,
        "definition_links":x.xpath("//a:definitionHead/@href|//a:definitionBody/@href",namespaces=N),
        "scope":x.xpath("//r:restriction/@excludes",namespaces=N),
        "expression":x.xpath("//a:FRBRExpression/a:FRBRuri/@value",namespaces=N),
        "references":x.xpath("//a:ref/@href",namespaces=N)}
try:
    a=Act(raw)
    out=E.fromstring(a.to_xml(),P)
    emit("COBALT_ROUNDTRIP",same_fields=fields(root)==fields(out),fields_before=fields(root),fields_after=fields(out),official_valid=s.validate(out),canonical_equal=E.tostring(root,method="c14n")==E.tostring(out,method="c14n"))
except Exception as e:emit("COBALT_ROUNDTRIP_ERROR",error=repr(e))
try:
    parser=AkomaNtosoParser(FrbrUri.parse("/akn/xx/act/2020/1/eng@2025-01-01"))
    txt=parser.unparse(raw)
    emit("BLUEBELL_UNPARSE",type=type(txt).__name__,text=str(txt)[:4000])
    out=parser.parse_to_xml(txt,"act")
    if isinstance(out,(bytes,str)): out=E.fromstring(out.encode() if isinstance(out,str) else out,P)
    emit("BLUEBELL_ROUNDTRIP",same_fields=fields(root)==fields(out),fields_after=fields(out),official_valid=s.validate(out))
    def body_text(x):
        return ["".join(q.itertext()).strip() for q in x.xpath("//a:body//a:p",namespaces=N)]
    ids=set(out.xpath("//@eId"))
    refs=out.xpath("//a:ref/@href",namespaces=N)
    emit("BLUEBELL_DETAIL",text_before=body_text(root),text_after=body_text(out),text_equal=body_text(root)==body_text(out),ids=sorted(ids),unresolved=[q for q in refs if q.startswith("#") and q[1:] not in ids],def_bodies=len(out.xpath("//a:defBody",namespaces=N)),definitions=len(out.xpath("//a:definitions",namespaces=N)))
except Exception as e:emit("BLUEBELL_ROUNDTRIP_ERROR",error=repr(e))
emit("COMPLETE",positive_official=positive)
