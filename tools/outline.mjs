import * as acorn from "/opt/node-tools/node_modules/acorn/dist/acorn.mjs";
import * as walk from "/opt/node-tools/node_modules/acorn-walk/dist/walk.mjs";
import fs from "fs";
const src=fs.readFileSync(process.argv[2],"utf8");
const ast=acorn.parse(src,{ecmaVersion:"latest",sourceType:"module",locations:true});
const out=[];
let body=ast.body;const blk=body.find(s=>s.type==="BlockStatement"||s.type==="TryStatement");if(blk)body=(blk.block||blk).body;for(const [i,st] of body.entries()){
  const names=[];
  if(st.type==="FunctionDeclaration"||st.type==="ClassDeclaration")names.push(st.id.name);
  if(st.type==="VariableDeclaration")for(const d of st.declarations){walk.full(d.id,n=>{if(n.type==="Identifier")names.push(n.name)})}
  const refs=new Set();
  walk.full(st,n=>{if(n.type==="Identifier")refs.add(n.name)});
  out.push({i,s:st.loc.start.line,e:st.loc.end.line,t:st.type,names,len:st.end-st.start,refs:[...refs]});
}
fs.writeFileSync(process.argv[3],JSON.stringify(out));
console.log(out.length);
