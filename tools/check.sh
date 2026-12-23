#!/usr/bin/env bash
# Checks src/main.js: a syntax check with node, then eslint.
# Prints the number of no-undef errors (names used but never defined; this must be 0) and lists each one,
# then a count of every other eslint rule that fired.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT" || exit 2
ESLINT=/opt/node-tools/node_modules/.bin/eslint
status=0

# Every file in src/ is an ES module, and "node --check FILE" parses as a script, which lets a few real
# errors through (an extra bracket inside a template literal is one). Piping the file in with
# --input-type=module parses it the way the browser will.
echo "== syntax, as ES modules"
for f in src/*.js; do
  if node --input-type=module --check < "$f" 2>/tmp/hhsyn.txt; then echo "  $f ok"; else echo "  $f FAILED"; head -4 /tmp/hhsyn.txt; exit 1; fi
done
echo "syntax: ok"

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
