import fs from 'node:fs';
const pages=['bedugul-tour.html','bali-lovina-tour.html','ubud-and-bedugul-tour.html','nort-waterfall-and-bedugul-tour.html','bedugul-and-jatiluwih-tour.html','bedugul-and-tanah-lot-tour.html','east-nusa-penida-tour.html','west-nusa-penida-tour.html','west-and-east-nusa-penida-tour.html'];
const master=fs.readFileSync('one-day-tour-template.html','utf8');
const main=master.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
if(!main)throw new Error('Single One Day Tour master main not found');
const slots=[...main.matchAll(/<!-- ONE-DAY-TOUR:CONTENT:([a-z0-9-]+) -->/g)].map(m=>m[1]);
if(slots.length!==11||new Set(slots).size!==11)throw new Error('Master must define exactly 11 top-level content slots; found '+slots.length);
function tagEnd(s,i){let q=null;for(;i<s.length;i++){const c=s[i];if(q){if(c===q)q=null;}else if(c==='"'||c==="'")q=c;else if(c==='>')return i+1;}throw Error('Unclosed HTML tag');}
function extract(s,id){
 const tags=/<([a-z][\w:-]*)\b[^>]*>/ig;let m=null;
 while((m=tags.exec(s))){if(new RegExp('\\bdata-template-section=["\\x27]'+id+'["\\x27]','i').test(m[0]))break;m=null;}
 if(!m)throw Error('Missing section '+id);
 const tag=m[1].toLowerCase(),openEnd=tagEnd(s,m.index);let depth=1;
 const t=/<\/?([a-z][\w:-]*)\b[^>]*>/ig;t.lastIndex=openEnd;let x;
 while((x=t.exec(s))){
  if(x[1].toLowerCase()!==tag)continue;
  const closing=x[0].startsWith('</'),self=/\/\s*>$/.test(x[0])||/^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i.test(tag);
  if(closing)depth--;else if(!self)depth++;
  if(depth===0)return s.slice(openEnd,x.index);
 }
 throw Error('Unclosed section '+id);
}
function mainStart(s){const m=/<main\b[^>]*>/i.exec(s);if(!m)throw Error('Page main missing');return m.index;}
function mainEnd(s){const i=s.lastIndexOf('</main>');if(i<0)throw Error('Page main close missing');return i+7;}
for(const page of pages){
 const source=fs.readFileSync(page,'utf8');let rendered=main;
 for(const id of slots)rendered=rendered.replace('<!-- ONE-DAY-TOUR:CONTENT:'+id+' -->',extract(source,id));
 const start=mainStart(source),end=mainEnd(source);
 fs.writeFileSync(page,source.slice(0,start)+rendered+source.slice(end));
 console.log('Rendered '+page+' from one-day-tour-template.html');
}
