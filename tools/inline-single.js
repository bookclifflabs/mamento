// Builds one self-contained file (data.js and photos inlined) for places that take a single HTML file.
// Run: node tools/inline-single.js > mamento-single.html
const fs=require('fs'),path=require('path'),r=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
let h=r('index.html'),d=r('data.js');
d=d.replace(/"(img\/[\w-]+\.jpg)"/g,(m,f)=>'"data:image/jpeg;base64,'+fs.readFileSync(path.join(__dirname,'..',f)).toString('base64')+'"');
process.stdout.write(h.replace('<script src="data.js"></script>','<script>'+d+'</script>'));
