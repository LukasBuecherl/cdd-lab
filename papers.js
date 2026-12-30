// Issue or conference year, area, title, lead authors, venue, DOI, summary, publication type.
const conferences=new Set(['ATVA 2026 · Proceedings dated 2027','QEST + FORMATS','QEST','VMCAI']);
const curated=[[2026, "Modeling", "A standardized SBML/PRISM benchmark library for stochastic model checking in synthetic biology", "Mohammad Ahmadi et al.", "Journal of Integrative Bioinformatics", "10.1515/jib-2026-0002", "A shared set of 88 test cases lets researchers compare how different tools estimate the probability of a biological event."], [2026, "Biological systems", "Rotating algal biofilm reactors retain core microbial communities during scale-up", "Eric Matthews et al.", "Journal of Biological Engineering", "10.1186/s13036-026-00635-y", "Which microbes persist when an algal biofilm reactor grows from a small experimental system to a larger one?"], [2026, "Design & standards", "SBOL converter: enabling backward compatibility for biological designs", "Metehan Ünal et al.", "Journal of Integrative Bioinformatics", "10.1515/jib-2026-0005", "Software that translates between versions of a biological design standard helps researchers reuse earlier designs."], [2026, "Modeling", "Ragtimer 1.0: Rapid Rare-Event Partial State Space Construction for Stochastic VAS", "Landon Taylor, Joshua Jeppson, Bingqing Hu, Lukas Buecherl & Zhen Zhang", "ATVA 2026 · Proceedings dated 2027", "10.1007/978-3-032-45597-0_14", "How can a verification tool focus on the states that matter for a rare event?"], [2025, "Design & standards", "A Decade of SBOL Visual: Growing Adoption of a Diagram Standard for Engineering Biology", "Lukas Buecherl et al.", "ACS Synthetic Biology", "10.1021/acssynbio.5c00417", "A look at how researchers use a common set of symbols to draw biological designs."], [2024, "Modeling", "Evaluating the Contribution of Model Complexity in Predicting Robustness in Synthetic Genetic Circuits", "Lukas Buecherl, Chris J. Myers & Pedro Fontanarrosa", "ACS Synthetic Biology", "10.1021/acssynbio.3c00708", "How much molecular detail does a model need to predict whether a genetic circuit will work reliably?"], [2024, "Modeling", "Rare-Event Guided Analysis of Infinite-State Chemical Reaction Networks", "Mohammad Ahmadi et al.", "QEST + FORMATS", "10.1007/978-3-031-68416-6_12", "The analysis focuses on rare outcomes in reaction networks with potentially unbounded molecule counts."], [2024, "Biological systems", "PhageBox: An Open Source Digital Microfluidic Extension With Applications for Phage Discovery", "Dreycey Albin et al.", "IEEE Transactions on Biomedical Engineering", "10.1109/TBME.2023.3295418", "An open hardware project explores how to move small droplets for phage research."], [2023, "Design & standards", "Synthetic biology open language (SBOL) version 3.1.0", "Lukas Buecherl et al.", "Journal of Integrative Bioinformatics", "10.1515/jib-2022-0058", "The specification defines how software can exchange biological designs and their relationships."], [2023, "Modeling", "STAMINA in C++: Modernizing an Infinite-State Probabilistic Model Checker", "Joshua Jeppson et al.", "QEST", "10.1007/978-3-031-43835-6_7", "A new implementation of software for analyzing models with infinitely many possible states."], [2023, "Design & standards", "SynBioSuite: A Tool for Improving the Workflow for Genetic Design and Modeling", "Zachary Sents et al.", "ACS Synthetic Biology", "10.1021/acssynbio.2c00597", "A software workflow connects genetic circuit design with computational modeling."], [2023, "Modeling", "A Comparison of Weighted Stochastic Simulation Methods for the Analysis of Genetic Circuits", "Mohammad Ahmadi et al.", "ACS Synthetic Biology", "10.1021/acssynbio.2c00553", "A comparison of methods for estimating the probability of events that ordinary simulations rarely encounter."], [2022, "Design & standards", "Engineering genetic circuits: advancements in genetic design automation tools and standards for synthetic biology", "Lukas Buecherl & Chris J. Myers", "Current Opinion in Microbiology", "10.1016/j.mib.2022.102155", "A review of the tools and shared formats used to design genetic circuits."], [2022, "Modeling", "STAMINA 2.0: Improving Scalability of Infinite-State Stochastic Model Checking", "Riley Roberts et al.", "VMCAI", "10.1007/978-3-030-94583-1_16", "How can we calculate event probabilities when a model has more states than a computer can store?"], [2021, "Modeling", "Stochastic Hazard Analysis of Genetic Circuits in iBioSim and STAMINA", "Lukas Buecherl et al.", "ACS Synthetic Biology", "10.1021/acssynbio.1c00159", "A circuit can briefly produce an unintended output even when it eventually reaches the correct state."]].map(row=>[...row,conferences.has(row[4])?'Conference paper':'Journal article']);
let papers=curated;
function paper([year,topic,title,authors,venue,ref,description,kind]){
 const link='https://doi.org/'+ref.split('/').map(encodeURIComponent).join('/');
 const lead=ref==='10.1186/s13036-026-00635-y'?'<a href="people.html#eric">Eric Matthews</a> et al. · Student-led':authors;
 return `<article class="paper"><div class="year">${year}<small>${topic}</small></div><div><h3><a href="${link}">${title} ↗</a></h3><div class="meta">${lead} · <i>${venue}</i> · ${kind}</div>${description?'<p>'+description+'</p>':''}</div></article>`
}
const list=document.querySelector('#list');
if(list){
 const query=document.querySelector('#query'),more=document.querySelector('#more');
 const filters=['year','topic','kind'].map((id,i)=>[document.getElementById(id),[0,1,7][i]]);
 let expanded=false;
 function resetOptions(){
  for(const [field,index] of filters){
   const current=field.value;
   field.length=1;
   const values=[...new Set(papers.map(row=>String(row[index])))];
   if(index!==0)values.sort();
   for(const value of values)field.add(new Option(value,value));
   field.value=values.includes(current)?current:'';
  }
 }
 function update(){
  const term=query.value.trim().toLowerCase();
  const result=papers.filter(row=>filters.every(([field,index])=>!field.value||field.value===String(row[index]))&&row.join(' ').toLowerCase().includes(term));
  const shown=expanded?result:result.slice(0,5);
  list.innerHTML=shown.map(paper).join('');
  document.querySelector('#count').textContent=result.length?'Showing '+shown.length+' of '+result.length+' matching '+(result.length===1?'work':'works'):'No matches. Try another term or clear the filters.';
  more.hidden=result.length<=5;
  more.textContent=expanded?'Show fewer':'Show all '+result.length+' results';
  more.setAttribute('aria-expanded',String(expanded));
 }
 function apply(){expanded=false;update()}
 for(const field of [query,...filters.map(([field])=>field)])field.addEventListener('input',apply);
 document.querySelector('#clear').onclick=()=>{query.value='';for(const [field] of filters)field.value='';apply();query.focus()};
 more.onclick=()=>{expanded=!expanded;update();if(expanded)list.querySelector('article:nth-child(6) a').focus();else more.focus()};
 connectORCID(resetOptions,update)
}else document.querySelector('#selected').innerHTML=papers.slice(0,2).map(paper).join('');
