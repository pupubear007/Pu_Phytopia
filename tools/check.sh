#!/usr/bin/env bash
# Checks src/main.js: a syntax check with node, then eslint.
# Prints the number of no-undef errors (names used but never defined; this must be 0) and lists each one,
# then a count of every other eslint rule that fired.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT" || exit 2
ESLINT=/opt/node-tools/node_modules/.bin/eslint
status=0

echo "== node --check src/main.js"
if node --check src/main.js; then echo "syntax: ok"; else echo "syntax: FAILED"; exit 1; fi

echo "== eslint"
json="$("$ESLINT" -c "$ROOT/eslint.config.mjs" src/main.js -f json 2>/dev/null)"
if [ -z "$json" ]; then echo "eslint produced no output"; exit 2; fi
printf '%s' "$json" | node -e '
let d="";process.stdin.on("data",c=>d+=c).on("end",()=>{
 const r=JSON.parse(d)[0]||{messages:[]};const m=r.messages;
 const fatal=m.filter(x=>x.fatal);
 if(fatal.length){fatal.forEach(x=>console.log(`parse error ${x.line}:${x.column} ${x.message}`));process.exit(1)}
 const nu=m.filter(x=>x.ruleId==="no-undef");
 console.log("no-undef errors: "+nu.length+(nu.length?"  (must be 0)":"  (ok)"));
 nu.forEach(x=>console.log(`  src/main.js:${x.line}:${x.column}  ${x.message}`));
 const c={};m.filter(x=>x.ruleId!=="no-undef").forEach(x=>c[x.ruleId]=(c[x.ruleId]||0)+1);
 const other=Object.entries(c);
 console.log("other eslint findings: "+(other.length?other.map(([k,v])=>k+" "+v).join(", "):"none"));
 process.exit(nu.length?1:0)})' || status=1
exit $status
