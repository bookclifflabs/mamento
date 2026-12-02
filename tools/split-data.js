// One-time helper: moves pure data tables out of index.html into data.js
const acorn=require('/opt/node-tools/node_modules/acorn');const fs=require('fs');
const root='/home/claude/mamento/';
let html=fs.readFileSync(root+'index.html','utf8');
const a=html.indexOf('<script>')+8,b=html.indexOf('</script>',a);let js=html.slice(a,b);
const ast=acorn.parse(js,{ecmaVersion:'latest',allowReturnOutsideFunction:true});
const GROUPS=[
 ['Wording shown in the app (one line per phrase; edit freely)',['MSG','ENC','AFF','HP','HA','HLOW','YLN','WCH']],
 ['Walk ideas: [text, steps]. Time shown = steps / 100, rounded',['WIDEAS']],
 ['Food: protein ideas, ingredient table, serving sizes, goal defaults',['PID','ING','STDP','DV']],
 ['Evening wind-down steps (WDS standard, WDC C-section)',['WDS','WDC']],
 ['Moves, yoga and plans',['MVSTEPS','MVPM','PALS','CYP','ALT','BACK','PH','PHMS','PC','PM','PLS']],
 ['Info icon tips',['TIPS']]];
const want=new Set(GROUPS.flatMap(g=>g[1]));
function pure(n){switch(n.type){case'Literal':return !n.regex;case'TemplateLiteral':return n.expressions.length==0;case'ArrayExpression':return n.elements.every(e=>e&&pure(e));case'ObjectExpression':return n.properties.every(p=>p.type==='Property'&&!p.computed&&pure(p.value));case'UnaryExpression':return pure(n.argument);default:return false}}
const assigned=new Set();
(function walk(n){if(!n||typeof n.type!=='string')return;if(n.type==='AssignmentExpression'&&n.left.type==='Identifier')assigned.add(n.left.name);if(n.type==='UpdateExpression'&&n.argument.type==='Identifier')assigned.add(n.argument.name);
 for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v.type==='string')walk(v)}})(ast);
const found={};const cuts=[];
for(const n of ast.body){if(n.type!=='VariableDeclaration')continue;
  const ds=n.declarations;const mine=ds.filter(d=>d.id.type==='Identifier'&&want.has(d.id.name)&&d.init&&pure(d.init)&&!assigned.has(d.id.name));
  if(!mine.length)continue;
  mine.forEach(d=>found[d.id.name]=js.slice(d.init.start,d.init.end));
  if(mine.length===ds.length){cuts.push([n.start,n.end+(js[n.end]===';'?0:0),true])}
  else for(const d of mine){const i=ds.indexOf(d);if(i<ds.length-1)cuts.push([d.start,ds[i+1].start,false]);else cuts.push([ds[i-1].end,d.end,false]);}}
const missing=[...want].filter(x=>!(x in found));console.log('not moved:',missing.join(' '));
cuts.sort((x,y)=>y[0]-x[0]);
for(const [s,e,whole] of cuts){let e2=e;if(whole){if(js[e2]===';')e2++;while(js[e2]===' '||js[e2]==='\t')e2++;if(js[e2]==='\n')e2++;}js=js.slice(0,s)+js.slice(e2)}
acorn.parse(js,{ecmaVersion:'latest',allowReturnOutsideFunction:true});
function ser(v,ind){const pad='  '.repeat(ind);const one=JSON.stringify(v);
 if(Array.isArray(v)||(v&&typeof v==='object')){
  if(one.length<=96&&!(Array.isArray(v)&&v.length>1&&v.every(x=>Array.isArray(x))&&one.length>60))return one;
  if(Array.isArray(v))return '[\n'+v.map(x=>pad+'  '+ser(x,ind+1)).join(',\n')+'\n'+pad+']';
  return '{\n'+Object.keys(v).map(k=>pad+'  '+JSON.stringify(k)+': '+ser(v[k],ind+1)).join(',\n')+'\n'+pad+'}';}
 return one}
let out='// Mamento data tables. Edit content here; the app logic lives in index.html.\n// One row per line. Keep the quotes and commas as they are.\n\n';
for(const [title,names] of GROUPS){out+='// ===== '+title+' =====\n';for(const n of names){if(!(n in found))continue;
  const val=new Function('return '+found[n])();out+='var '+n+' = '+ser(val,0)+';\n\n'}}
fs.writeFileSync(root+'data.js',out);
html=html.slice(0,a)+js+html.slice(b);
html=html.replace('<script>','<script src="data.js"></script>\n<script>');
fs.writeFileSync(root+'index.html',html);
console.log('moved',Object.keys(found).length,'data.js bytes',out.length);
