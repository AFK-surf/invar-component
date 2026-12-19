import json,sys
r=json.load(open(sys.argv[1]))
print("ok", r.get("ok"))
for d in r.get("diagnostics",[]):
    f=d.get("file","").split("/")[-1]
    print("%s:%s:%s: %s %s" % (f, d.get("line"), d.get("col"), d.get("code"), d.get("message","")[:400]))
for t in r.get("tests",[]):
    print(("PASS " if t.get("ok") else "FAIL ")+t.get("name",""))
    out = t.get("output","")
    if not t.get("ok"): print(out[-3000:])
    else:
        for l in out.splitlines():
            if l.startswith("PERF"): print("  "+l)
if "total" in r: print("passed",r.get("passed"),"failed",r.get("failed"),"total",r.get("total"))
