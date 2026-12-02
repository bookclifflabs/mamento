const acorn=require('/opt/node-tools/node_modules/acorn');const fs=require('fs');const vm=require('vm');
let d=fs.readFileSync('data.js','utf8');
const c={};vm.createContext(c);vm.runInContext(d+';this.ING=ING;this.STDP=STDP',c);
const rows=c.ING.map((r,i)=>{const z=c.STDP[i]||[0,""];return [r[0],r[1],r[2],r[3],r[4],r[5],r[6]||0,r[7]||0,r[8]||"",z[0],z[1]]});
const txt='var ING = [\n'+rows.map(r=>'  '+JSON.stringify(r)).join(',\n')+'\n];\n';
const hdr='// Ingredients, one row each. Columns: 0 names (| separated), 1 kcal, 2 protein g, 3 carbs g, 4 fat g, 5 fiber g (all per 100 g),\n// 6 grams per cup (0 = none), 7 grams per piece (0 = none), 8 "k" canned or "c" cooked (or ""), 9 and 10 starting amount and unit.\n';
const ast=acorn.parse(d,{ecmaVersion:'latest'});
let cuts=[];for(const n of ast.body){if(n.type==='VariableDeclaration'){const nm=n.declarations[0].id.name;if(nm==='ING')cuts.push([n.start,n.end+1,hdr+txt]);if(nm==='STDP')cuts.push([n.start,n.end+1,'']);}}
cuts.sort((a,b)=>b[0]-a[0]);for(const [s,e,t] of cuts)d=d.slice(0,s)+t+d.slice(e);
d=d.replace(/\n{3,}/g,'\n\n');
fs.writeFileSync('data.js',d);
let h=fs.readFileSync('index.html','utf8');
h=h.replace('var k=ING.indexOf(r),z=STDP[k];if(z&&ingUnits(r).indexOf(z[1])>=0)return {q:z[0],u:z[1]};','if(r[9]&&ingUnits(r).indexOf(r[10])>=0)return {q:r[9],u:r[10]};');
fs.writeFileSync('index.html',h);
console.log(h.includes('STDP'),rows.length);
