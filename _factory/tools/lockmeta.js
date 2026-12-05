// Locked-note screen data (title, chapter, tier, other parts) for notes/<file>, read from CHAPTERS in index.html.
// Used by lock.js (new notes) and lockshell.js (re-skins every locked note).
const fs=require('fs'),path=require('path');
function chapters(repo){
  const src=fs.readFileSync(path.join(repo,'index.html'),'utf8');
  const i=src.indexOf('const CHAPTERS = [');if(i<0)throw new Error('CHAPTERS not found in index.html');
  const a=src.indexOf('[',i);let d=0,b=-1;
  for(let k=a;k<src.length;k++){if(src[k]==='[')d++;else if(src[k]===']'&&--d===0){b=k;break}}
  return (0,eval)(src.slice(a,b+1));
}
function metaFor(CH,file){
  const url='notes/'+path.basename(file);
  for(const c of CH){const eps=c.episodes||[];const e=eps.find(x=>x.url===url);if(!e)continue;
    const ep=x=>({t:x.title,u:x.url,m:x.mins||0,f:x.tier==='free'?1:0});
    let free=eps.filter(x=>x.tier==='free'&&x.url!==url),scope='chapter';
    if(!free.length){scope='subject';free=CH.filter(o=>o!==c&&o.cls===c.cls&&o.subject===c.subject).flatMap(o=>(o.episodes||[]).filter(x=>x.tier==='free'));}
    return {title:e.title,mins:e.mins||0,desc:e.desc||'',tier:e.tier==='free'?'free':'pass',
      cls:c.cls||'',subject:c.subject||'',chNum:c.num||'',chTitle:c.title||'',
      chParts:eps.length,chPass:eps.filter(x=>x.tier!=='free').length,
      parts:eps.map(ep),free:free.slice(0,3).map(x=>({t:x.title,u:x.url,m:x.mins||0})),freeScope:scope};
  }
  return {tier:'pass'};
}
// JSON safe inside a <script> block
const js=o=>JSON.stringify(o).replace(/</g,'\\u003c');
module.exports={chapters,metaFor,js};
