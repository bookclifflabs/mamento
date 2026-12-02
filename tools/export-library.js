// Writes Library tables from data.js so the Library never has to be typed by hand.
// Run: node tools/export-library.js > library-tables.md   (paste or hand to Claude to update the Library tab)
const vm=require('vm'),fs=require('fs'),path=require('path');
const c={};vm.createContext(c);
vm.runInContext(fs.readFileSync(path.join(__dirname,'..','data.js'),'utf8')+';this.D={TXT:TXT,WIDEAS:WIDEAS,PID:PID,ING:ING,DV:DV}',c);
const D=c.D,esc=s=>String(s).replace(/\|/g,'\\|');
const table=(head,rows,right=[])=>['| '+head.join(' | ')+' |','| '+head.map((_,i)=>right.includes(i)?'---:':'---').join(' | ')+' |',...rows.map(r=>'| '+r.map(esc).join(' | ')+' |')].join('\n');
let o='';
o+='## Walk ideas ('+D.WIDEAS.reduce((n,g)=>n+g.l.length,0)+')\n\n'+table(['Where','Idea','Steps','Time'],D.WIDEAS.flatMap(g=>g.l.map(([t,s])=>[g.n,t,s.toLocaleString('en-US'),'about '+Math.max(1,Math.round(s/100))+' min'])),[2,3])+'\n\n';
o+='## Protein ideas\n\n'+table(['Meal','Idea','Serving','Protein (g)','Calories'],Object.entries(D.PID).flatMap(([m,l])=>l.map(r=>[m,...r])),[3,4])+'\n\n';
o+='## Ingredients (per 100 g)\n\n'+table(['Names','kcal','Protein','Carbs','Fat','Fiber','g per cup','g per piece','Flag','Start'],D.ING.map(r=>[r[0].split('|').join(', '),r[1],r[2],r[3],r[4],r[5],r[6]||'',r[7]||'',r[8]||'',r[9]?r[9]+' '+r[10]:'']),[1,2,3,4,5,6,7])+'\n\n';
o+='## Wording\n\n'+Object.entries(D.TXT).map(([k,v])=>'### '+k+'\n\n'+JSON.stringify(v,null,1)).join('\n\n')+'\n';
process.stdout.write(o);
