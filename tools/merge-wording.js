const acorn=require('/opt/node-tools/node_modules/acorn');const fs=require('fs');const vm=require('vm');
const map={MSG:'msg',ENC:'enc',AFF:'aff',HP:'hp',HA:'ha',HLOW:'low',YLN:'yln',WCH:'wch'};
let h=fs.readFileSync('index.html','utf8');
const a=h.indexOf('<script>')+8,b=h.indexOf('</script>',a);let js=h.slice(a,b);
const ast=acorn.parse(js,{ecmaVersion:'latest',allowReturnOutsideFunction:true});
const edits=[];let shadow=[];
(function walk(n,p,k){if(!n||typeof n.type!=='string')return;
 if(n.type==='Identifier'&&map[n.name]){
   const isProp=p&&((p.type==='MemberExpression'&&k==='property'&&!p.computed)||(p.type==='Property'&&k==='key'&&!p.computed&&!p.shorthand));
   if(!isProp){ if(p&&(p.type==='VariableDeclarator'&&k==='id'||(/Function/.test(p.type)&&k==='params')||p.type==='CatchClause'))shadow.push(n.name+'@'+n.start); else edits.push([n.start,n.end,'TXT.'+map[n.name]]);}}
 for(const kk in n){const v=n[kk];if(Array.isArray(v))v.forEach(x=>walk(x,n,kk));else if(v&&typeof v.type==='string')walk(v,n,kk)}})(ast,null,null);
if(shadow.length)throw new Error('shadowed: '+shadow);
edits.sort((x,y)=>y[0]-x[0]);for(const [s,e,t] of edits)js=js.slice(0,s)+t+js.slice(e);
acorn.parse(js,{ecmaVersion:'latest',allowReturnOutsideFunction:true});
fs.writeFileSync('index.html',h.slice(0,a)+js+h.slice(b));
console.log('replaced',edits.length);
// data.js
let d=fs.readFileSync('data.js','utf8');const c={};vm.createContext(c);vm.runInContext(d+';'+Object.keys(map).map(k=>'this.'+k+'='+k).join(';'),c);
const dast=acorn.parse(d,{ecmaVersion:'latest'});let cuts=[],first=null;
for(const n of dast.body)if(n.type==='VariableDeclaration'&&map[n.declarations[0].id.name]){cuts.push([n.start,n.end+1]);if(first===null||n.start<first)first=n.start}
const body='// Every phrase the app can show. One line per phrase.\n// msg: motivational quote on Today. enc: lines under a finished habit icon. aff: Nourish lines.\n// hp, ha: Today headline when nothing done (hp) and partly done (ha). low: low-energy day text.\n// yln: Day complete lines. wch: "What changed" check-in choices.\nvar TXT = {\n'+Object.entries(map).map(([k,v])=>'  '+v+': '+JSON.stringify(c[k],null,2).replace(/\n/g,'\n  ')).join(',\n')+'\n};\n\n';
cuts.sort((x,y)=>y[0]-x[0]);for(const [s,e] of cuts)d=d.slice(0,s)+(s===first?body:'')+d.slice(e);
fs.writeFileSync('data.js',d.replace(/\n{3,}/g,'\n\n'));
