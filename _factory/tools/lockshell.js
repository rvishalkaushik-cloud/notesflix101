// Re-skin every locked note with engine/lock_template.html, keeping its encrypted payload (P) as it is.
// Run after changing the template or index.html CHAPTERS (titles, tiers):  node _factory/tools/lockshell.js [repo]
const fs=require('fs'),path=require('path');const {chapters,metaFor,js}=require('./lockmeta');
const repo=path.resolve(process.argv[2]||path.join(__dirname,'..','..'));
const tpl=fs.readFileSync(path.join(__dirname,'..','engine','lock_template.html'),'utf8');
const CH=chapters(repo);let n=0,skip=[];
for(const f of fs.readdirSync(path.join(repo,'notes')).filter(f=>f.endsWith('.html'))){
  const p=path.join(repo,'notes',f),s=fs.readFileSync(p,'utf8');
  if(!/<title>Notesflix 101 · Locked note<\/title>/.test(s))continue;
  const m=s.match(/^(?:const|var) P=(\{"s":"[^"]+","i":"[^"]+","c":"[^"]+"\});$/m);
  if(!m){skip.push(f);continue}
  const out=tpl.replace('__META__',()=>js(metaFor(CH,f))).replace('__P__',()=>m[1]);
  if(out!==s){fs.writeFileSync(p,out);n++}
}
console.log('re-skinned',n,'locked notes',skip.length?'· SKIPPED (no payload): '+skip.join(', '):'');
