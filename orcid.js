// Public works only. Keep the editor's descriptions, issue years and chosen highlights.
const orcidID='0000-0002-4844-6605';
const orcidURL='https://pub.orcid.org/v3.0/'+orcidID+'/works';
function cleanDOI(s){return String(s||'').trim().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/i,'').toLowerCase()}
function extractWorks(data){
 if(!Array.isArray(data.group))throw Error('No work groups');
 return data.group.flatMap(group=>{
  const w=group['work-summary']?.find(w=>w.visibility==='public');
  if(!w)return [];
  const title=w.title?.title?.value?.trim(),year=Number(w['publication-date']?.year?.value);
  const ids=[...(w['external-ids']?.['external-id']||[]),...(group['external-ids']?.['external-id']||[])];
  const doi=cleanDOI(ids.find(i=>i['external-id-type']==='doi'&&i['external-id-relationship']==='self')?.['external-id-value']);
  if(!title||!Number.isInteger(year)||year<1900||year>2100||!/^10\.\d{4,9}\/\S+$/.test(doi)||!['journal-article','book-chapter','conference-paper','proceedings','book'].includes(w.type))return [];
  const kind={'journal-article':'Journal article','conference-paper':'Conference paper','proceedings':'Proceedings','book-chapter':'Book chapter','book':'Book'}[w.type];
  return [{year,title,doi,kind,venue:w['journal-title']?.value||w.type.replaceAll('-',' ')}]
 })
}
const safeText=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function combined(manual,records){
 const seen=new Set(manual.map(p=>cleanDOI(p[5]))),matches=new Set(),extra=[];
 for(const w of records){
  if(seen.has(w.doi)){matches.add(w.doi);continue}
  if(extra.some(p=>p[5]===w.doi))continue;
  extra.push([w.year,'From ORCID',safeText(w.title),'Lukas Buecherl · ORCID record',safeText(w.venue),w.doi,'',w.kind||'Other'])
 }
 return {rows:[...manual,...extra].sort((a,b)=>b[0]-a[0]),matched:matches.size}
}
async function connectORCID(resetOptions,update){
 const key='works-v1-'+orcidID,day=86400000;
 const status=document.querySelector('#sync'),refresh=document.querySelector('#refresh');
 const render=(records,stamp)=>{
  const result=combined(curated,records);
  papers=result.rows;
  resetOptions();update();
  status.textContent=stamp+' · '+result.matched+' matches · '+(papers.length-curated.length)+' additional works'
 };
 let cache;
 try{const item=JSON.parse(localStorage.getItem(key));if(item?.data&&Date.now()-item.at<day)cache=item}catch{}
 let cached;
 try{if(cache)cached=extractWorks(cache.data)}catch{cache=null}
 render(cached||snapshot,cache?'Checked in the past 24 hours':'Saved ORCID list · 19 Dec 2026');
 async function request(){
  refresh.disabled=true;const previous=status.textContent;status.textContent='Checking public works…';
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),9000);
  try{
   const response=await fetch(orcidURL,{headers:{Accept:'application/json'},credentials:'omit',referrerPolicy:'no-referrer',signal:ctrl.signal,cache:'no-store'});
   if(!response.ok)throw Error('Unavailable');
   const data=await response.json(),records=extractWorks(data);
   render(records,'Checked just now');
   try{localStorage.setItem(key,JSON.stringify({data,at:Date.now()}))}catch{}
  }catch{status.textContent='Couldn’t refresh. '+previous}
  finally{clearTimeout(timer);refresh.disabled=false}
 }
 refresh.onclick=request;
 if(!cache&&location.protocol!=='file:')await request()
}
