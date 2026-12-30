// Preserve shared links to projects on the original research page.
if(section==='research'){
  const redirect=()=>{
    const key=location.hash.slice(1);
    if(key==='collaborations'){location.replace('cellular-dynamics.html#communities');return;}
    const pages={'cellular-dynamics':['timing','rna','fungi','communities'],'predictive-modeling':['expression','inference','variability'],'robust-design':['reliability','standards','verification']};
    for(const [name,projects] of Object.entries(pages)){
      if(key===name || projects.includes(key)){
        location.replace(name+'.html'+(key===name?'':location.hash));
        return;
      }
    }
  };
  window.addEventListener('hashchange',redirect);
  redirect();
}

const X=f=>64+368*f;
const line=(x,y,u,v,attributes='')=>`<path d="M${x} ${y}L${u} ${v}" stroke="currentColor" ${attributes}/>`;
const textAt=(x,y,value,anchor="middle")=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="currentColor">${value}</text>`;
const rule='stroke-dasharray="4 5" stroke-width="2"';
function axis(max){
  return line(64,176,432,176)+Array.from({length:6},(_,i)=>textAt(X(i/5),201,(max*i/5).toFixed(0))).join('');
}
function clock(t){
  const rows=[['100',152],['000',260],['011',574]];
  const position=v=>64+316*v/650;
  let svg=line(64,176,380,176)+textAt(4,22,'Input','start')+textAt(470,22,'Time','end');
  for(const n of [0,130,260,390,520,650])svg+=textAt(position(n),201,n);
  let count=0;
  rows.forEach(([id,v],i)=>{
    const y=55+i*45,x=position(v);
    svg+=textAt(4,y+6,id,'start')+line(64,y,x,y,'stroke-width="5"');
    if(v<=t)count++;
    svg+=`<circle cx="${x}" cy="${y}" r="8" stroke="currentColor" stroke-width="3" fill="${v<=t?'currentColor':'white'}"/>`+textAt(470,y+6,v,'end');
  });
  const x=position(t);
  svg=line(x,30,x,176,'style="stroke:var(--accent)" '+rule)+svg;
  return [svg,`${count} of 3 responses reach the threshold by time ${t}.`,'Input 100 reaches 60 molecules at 152, 000 at 260 and 011 at 574. The dashed line marks the deadline.'];
}
function dip(t){
  const x=u=>X(u/10), limit=x(4+t);
  let svg=axis(10)+textAt(64,19,'Signal','start')+textAt(432,19,'Allowed time','end');
  svg+=`<rect x="${x(4)}" y="33" width="${limit-x(4)}" height="136" fill="#b64e24" opacity=".16"/>`;
  svg+=line(limit,32,limit,169,'style="stroke:var(--accent)" stroke-width="3"')+line(64,94,432,94,rule)+textAt(65,118,'Threshold','start');
  svg+=`<path d="M64 44H${x(3)}L${x(5)} 144L${x(7)} 44H432" stroke="currentColor" stroke-width="5" fill="none"/>`;
  for(const i of [4,6])svg+=`<circle cx="${x(i)}" cy="94" r="6"/>`;
  return [svg,`The 2-unit dip ${t<2?'exceeds':'stays within'} the ${t.toFixed(1)}-unit tolerance.`,'Signal drops below threshold at time 4 and recovers at time 6. The vertical line ends the allowed interval.'];
}
document.querySelectorAll('[data-example]').forEach(figure=>{
  const input=figure.querySelector('input'), draw={clock,dip}[figure.dataset.example];
  function update(){
    const [svg,message,label]=draw(Number(input.value));
    const value=Number(input.value).toFixed(input.step==='1'?0:input.step==='0.1'?1:2);
    figure.querySelector('label span').textContent=value;
    figure.querySelector('.drawing').innerHTML=`<svg viewBox="0 0 480 210" font-size="21" role="img" aria-label="${label}">${svg}</svg>`;
    figure.querySelector('output').textContent=message;
  }
  input.addEventListener('input',update);
  update();
  figure.querySelector('.adjust').hidden=false;
});
