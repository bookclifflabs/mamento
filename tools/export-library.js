// Writes Library tables from data.js so the Library never has to be typed by hand.
// Run: node tools/export-library.js > library-tables.md   (paste or hand to Claude to update the Library tab)
const vm=require('vm'),fs=require('fs'),path=require('path');
const c={};vm.createContext(c);
vm.runInContext(fs.readFileSync(path.join(__dirname,'..','data.js'),'utf8')+';this.D={TXT:TXT,WIDEAS:WIDEAS,PID:PID,ING:ING,DV:DV,PH:PH,PHMS:PHMS,PHXC:PHXC,PHYR:PHYR,CHN:CHN}',c);
const D=c.D,esc=s=>String(s).replace(/\|/g,'\\|');
const table=(head,rows,right=[])=>['| '+head.join(' | ')+' |','| '+head.map((_,i)=>right.includes(i)?'---:':'---').join(' | ')+' |',...rows.map(r=>'| '+r.map(esc).join(' | ')+' |')].join('\n');
let o='';
o+='## Walk ideas ('+D.WIDEAS.reduce((n,g)=>n+g.l.length,0)+')\n\n'+table(['Where','Idea','Steps','Time'],D.WIDEAS.flatMap(g=>g.l.map(([t,s])=>[g.n,t,s.toLocaleString('en-US'),'about '+Math.max(1,Math.round(s/100))+' min'])),[2,3])+'\n\n';
o+='## Protein ideas\n\n'+table(['Meal','Idea','Serving','Protein (g)','Calories'],Object.entries(D.PID).flatMap(([m,l])=>l.map(r=>[m,...r])),[3,4])+'\n\n';
o+='## Ingredients (per 100 g)\n\n'+table(['Names','kcal','Protein','Carbs','Fat','Fiber','g per cup','g per piece','Flag','Start'],D.ING.map(r=>[r[0].split('|').join(', '),r[1],r[2],r[3],r[4],r[5],r[6]||'',r[7]||'',r[8]||'',r[9]?r[9]+' '+r[10]:'']),[1,2,3,4,5,6,7])+'\n\n';
o+=charmTable()+'\n\n';
function charmTable(){const rows=[],PN=D.PH.map(p=>p.n);
 D.PHMS.forEach((l,p)=>l.forEach(m=>{const k=m[0]==='s'?p+'s':p+m[0],n=D.CHN[k],tap=m[0]==='c'||m[0]==='e';rows.push([PN[p],m[0]==='s'?'Move your body (3 rings)':m[1],p===3?(m[0]==='e'?'Optional, renews':'Required, renews'):'Required',n[0],tap?'Tap':'App',n[1]])}));
 D.PHXC.forEach((l,p)=>l.forEach((d,i)=>{const n=D.CHN[p+'x'+i];rows.push([PN[p],d[0],'Extra credit',n[0],d[2]==='a'?'App':'Tap',n[1]])}));
 D.PHYR.forEach((d,i)=>{const n=D.CHN['3y'+i];rows.push([PN[3],d[0],'Moon year',n[0],d[2]==='a'?'App':'Tap (date window)',n[1]])});
 return '## Charms ('+rows.length+')\n\nOne row per charm. The tap note is what she sees when she taps the charm in Charms. Edit CHN in data.js, then run this export.\n\n'+table(['Phase','Charm','Kind','Tap note (what she sees)','Earned by','Trigger rule (how the app decides)'],rows)}
o+='## Wording\n\n'+Object.entries(D.TXT).map(([k,v])=>'### '+k+'\n\n'+JSON.stringify(v,null,1)).join('\n\n')+'\n';
process.stdout.write(o);
