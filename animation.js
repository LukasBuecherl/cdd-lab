(()=>{
const host=document.querySelector('#lab-animation')
const root=host.attachShadow({mode:'open'})
root.append(document.querySelector('#animation-template').content.cloneNode(true))
const $=s=>root.getElementById(s)
const [story,scene,copy,tag,desc,sliders,prod,loss,pv,lv,next,skip,art,steps,pause,grid,curve,circuit,guides,labels,symbols,expression,math,graph,nascent,message,chain,poly,ribo]=['story', 'scene', 'copy', 'tag', 'desc', 'sliders', 'prod', 'loss', 'pv', 'lv', 'next', 'skip', 'art', 'steps', 'pause', 'grid', 'curve', 'circuit', 'guides', 'labels', 'symbols', 'expression', 'math', 'graph', 'nascent', 'message', 'chain', 'poly', 'ribo'].map($)
const data=JSON.parse(document.querySelector('#animation-copy').textContent)
const descriptions=['A rotating DNA double helix.', 'SBOL Visual transcription unit with a bent arrow, dome, pentagon and T on a DNA backbone.', 'RNA polymerase moves along DNA. A ribosome translates mRNA into protein.', 'The rate of change of protein P equals constant production alpha minus the degradation rate constant delta times P.', '']
const mast=document.querySelector('#mast')
const menu=document.createElement('button')
menu.textContent='Menu'
const nav=mast.querySelector('nav')
nav.id='home-navigation'
menu.setAttribute('aria-controls',nav.id)
function toggle(open){
 menu.setAttribute('aria-expanded',String(open))
 mast.classList.toggle('expanded',open)
}
toggle(false)
menu.onclick=()=>toggle(!mast.classList.contains('expanded'))
mast.insertBefore(menu,nav)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mast.classList.contains('expanded')){toggle(false);menu.focus()}})
document.addEventListener('click',e=>{if(!mast.contains(e.target))toggle(false)})
new ResizeObserver(()=>{host.style.setProperty('--top',mast.offsetHeight+'px');update()}).observe(mast)
let stage=-1,phase=0,paused=false,progress=0,reduce=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:760px)')
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d')
let manual=0
function compact(){return innerHeight-mast.offsetHeight<(mobile.matches?660:510)}
function go(i){
 if(compact()){
  manual=i;update()
  window.scrollTo({top:Math.max(0,scrollY+story.getBoundingClientRect().top-mast.offsetHeight),behavior:'instant'})
  return
 }
 window.scrollTo({top:i*(story.offsetHeight-scene.offsetHeight)/4,behavior:reduce.matches||Math.abs(stage-i)>1?'instant':'smooth'})}
data.forEach(([label],i)=>{let b=document.createElement('button');b.textContent=label;b.onclick=()=>go(i);steps.append(b)})
function plot(){
let a=+prod.value,d=+loss.value,model=(t,b=a,k=d)=>b/k*(1-Math.exp(-k*t)),max=Math.ceil(Math.max(22,model(40)*1.07)/10)*10
pv.textContent=a.toFixed(1)+' a.u./min';lv.textContent=d.toFixed(2)+' min⁻¹'
const atTen=model(10)
const matched=Math.abs(a/d-20)<1e-8
$('title').innerHTML=matched?data[4][2]:'Does the cell <br><em>respond in time?</em>'
desc.innerHTML=a===6&&d===.30?data[4][3]:
 'The baseline approaches 20 units. Your response approaches '+(a/d).toFixed(1)+' units. Can you reach 18 units by minute ten?'
$('result').textContent='At 10 min · Baseline '+model(10,3,.15).toFixed(1)+' · Yours '+atTen.toFixed(1)+' units'
let g=''
for(let i=0;i<=4;i++){let y=375-i*78.75;g+='<path stroke="#c6cac8" stroke-dasharray="3 5" d="M80 '+y+'H562"/><text text-anchor="end" x="65" y="'+(y+6)+'">'+max*i/4+'</text><text text-anchor="middle" x="'+(80+i*120)+'" y="406">'+i*10+'</text>'}
const y=375-315*18/max
grid.innerHTML=g+'<path d="M200 60V375M80 '+y+'H562" stroke="#647383" stroke-width="1.7" stroke-dasharray="3 5" fill="none"/><circle cx="200" cy="'+(375-315*model(10,3,.15)/max)+'" r="6" fill="#0f2439"/><rect x="194" y="'+(369-315*atTen/max)+'" width="12" height="12" fill="#b64e24"/>'
for(let line of [$('ref'),curve])line.setAttribute('d',Array.from({length:201},(_,i)=>(i?'L':'M')+(80+2.4*i)+' '+(375-315*(line===curve?model(i/5):model(i/5,3,.15))/max)).join(''))
art.setAttribute('aria-label','Time to reach half the final level is '+(Math.log(2)/d).toFixed(2)+' minutes versus 4.62 at baseline. The target is 18 units by minute ten. Predicted protein at 40 minutes is '+model(40).toFixed(1)+' arbitrary units. Baseline is '+model(40,3,.15).toFixed(1)+'.')
}
prod.oninput=loss.oninput=plot
$('reset').onclick=()=>{prod.value=prod.defaultValue;loss.value=loss.defaultValue;plot()}
function display(i){
stage=i;copy.dataset.i=i
let [,k,h,p]=data[i],alt=descriptions[i];tag.innerHTML=k;$('title').innerHTML=h;desc.innerHTML=p;art.setAttribute('aria-label',alt)
sliders.hidden=i!==4
if(i===4)plot()
next.innerHTML=i===4?'Our research':i===0?'<svg width="15" height="21" viewBox="0 0 16 22" fill="none" stroke="white" stroke-width="1.5" aria-hidden="true"><rect x="1" y="1" width="14" height="20" rx="7"/><path d="M8 5v5"/></svg>Scroll to explore':'Next stage'
if(i===0&&compact())next.textContent='Next stage'
skip.textContent=i===4?'Replay':'Skip animation'
next.onclick=()=>{if(i===4){const target=document.getElementById('overview');target.focus({preventScroll:true});target.scrollIntoView({behavior:reduce.matches?'instant':'smooth'})}else go(i+1)}
skip.onclick=()=>go(i===4?0:4)
Array.from(steps.children).forEach((b,j)=>{b.setAttribute('aria-current',j===i);b.classList.toggle('past',j<i)})
}
function draw(){
let t=ease((progress-.14)/.68),w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(devicePixelRatio,2),s=Math.min(w/600,h/500)
if(canvas.width!==Math.round(w*r)||canvas.height!==Math.round(h*r)){canvas.width=Math.round(w*r);canvas.height=Math.round(h*r)}
let c=ctx;c.setTransform(r*s,0,0,r*s,w*r/2,h*r/2);c.clearRect(-w/s,-h/s,2*w/s,2*h/s)
if(t>=1)return
c.globalAlpha=1-t;c.strokeStyle='#b9bdb8';c.lineWidth=.85
for(let radius of [201,229]){c.setLineDash(radius===201?[2,6]:[]);c.beginPath();c.arc(0,0,radius,0,7);c.stroke()}
for(let i=0;i<120;i++){c.rotate(Math.PI/60);c.beginPath();c.moveTo(229,0);c.lineTo(i%5?232:238,0);c.stroke()}
for(let x of [-223,223])for(let y of [-173,173]){c.beginPath();c.moveTo(x-6,y);c.lineTo(x+6,y);c.moveTo(x,y-6);c.lineTo(x,y+6);c.stroke()}
c.save()
c.rotate(-.63*(1-t))
if(!draw.model)draw.model=makeHelix()
draw.model(c,phase,t,s*r)
c.restore()
}

// A single indexed mesh. All parts share a rotation and a per-pixel depth
// buffer, including the small collars where the bases enter the strands.
function makeHelix(){
 const tau=2*Math.PI,step=25,count=22,radius=73,twist=tau/10.5
 const vertices=[],faces=[]
 const paint=[[32,73,109],[190,82,39],[94,145,176],[216,128,73]]
 function ring(n,previous,sample,material){
  const first=vertices.length
  for(let i=0;i<n;i++){
   vertices.push([...sample(tau*i/n),...paint[material]])
   if(previous==null)continue
   const j=(i+1)%n
   faces.push(previous+i,first+i,first+j,previous+i,first+j,previous+j)
  }
  return first
 }
 for(let side=0;side<2;side++){
  // Sweep a softened rectangular section along a helical path.
  const length=count*8+6
  let prev=null
  for(let i=0;i<=length;i++){
   const k=(i-3)/8-count/2,a=twist*k+side*Math.PI
   const co=Math.cos(a),si=Math.sin(a),slope=radius*twist/step
   const axial=slope/Math.hypot(slope,1),tangent=1/Math.hypot(slope,1)
   prev=ring(12,prev,p=>{
    const u=Math.cos(.12-p),v=Math.sin(.12-p)
    const w=7.8*Math.sign(u)+3.2*u,h=.4*Math.sign(v)+3.2*v
    return [step*k+w*axial,(radius+h)*co+w*tangent*si,(radius+h)*si-w*tangent*co,
     axial*u,v*co+u*tangent*si,v*si-u*tangent*co]
   },side)
   if(i===0||i===length)for(let j=1;j<11;j++){
    if(i===0)faces.push(prev,prev+j,prev+j+1)
    else faces.push(prev,prev+j+1,prev+j)
   }
  }
  // Each half runs from the central seam to a domed seat on its strand.
  for(let i=0;i<=count;i++){
   const k=i-count/2,a=k*twist+side*Math.PI,co=Math.cos(a),si=Math.sin(a)
   function lathe(profile,material){
    let last=null
    for(const [d,r,bend] of profile){
     last=ring(12,last,p=>{
      const u=Math.cos(p),v=Math.sin(p),m=Math.cos(bend),n=Math.sin(bend)
      return [step*k+r*u,d*co-r*v*si,d*si+r*v*co,
       u*m,n*co-v*si*m,n*si+v*co*m]
     },material)
    }
   }
   lathe([[0,3.8,-1],[1,4.7,0],[64,4.7,0],[69,5.4,0]],side+2)
   lathe([[65,4.6,-1],[66,6,-.3],[70,6.6,0],[76,6.6,0],[78,5.9,.65],[79,4,1.3],[79.4,0,Math.PI/2]],side)
  }
 }
 const mesh=new Float32Array(vertices.flat()),tri=new Uint16Array(faces)
 const screen=new Float32Array(vertices.length*6)
 const layer=document.createElement('canvas'),g=layer.getContext('2d')
 let depth,image
 function triangle(i,j,k,w,h){
  const x=screen[i],y=screen[i+1],bx=screen[j],by=screen[j+1],cx=screen[k],cy=screen[k+1]
  const dx=bx-x,dy=by-y,ex=cx-x,ey=cy-y,det=dx*ey-dy*ex
  if(det<.001)return
  const left=Math.max(0,Math.ceil(Math.min(x,bx,cx))),right=Math.min(w-1,Math.floor(Math.max(x,bx,cx)))
  const top=Math.max(0,Math.ceil(Math.min(y,by,cy))),bottom=Math.min(h-1,Math.floor(Math.max(y,by,cy)))
  const pixels=image.data,du=ey/det,dv=-dy/det
  for(let py=top;py<=bottom;py++){
   // Clip each scanline to the triangle before interpolating.
   let start=left,stop=right
   const first=x+(py-y)*ex/ey,second=x+(py-y)*dx/dy,third=bx+(py-by)*(ex-dx)/(ey-dy)
   if(du>0)start=Math.max(start,Math.ceil(first))
   else if(du<0)stop=Math.min(stop,Math.floor(first))
   if(dv>0)start=Math.max(start,Math.ceil(second))
   else if(dv<0)stop=Math.min(stop,Math.floor(second))
   if(du+dv<0)start=Math.max(start,Math.ceil(third))
   else if(du+dv>0)stop=Math.min(stop,Math.floor(third))
   let u=(start-x)*du-(py-y)*ex/det,v=(start-x)*dv+(py-y)*dx/det
   for(let px=start;px<=stop;px++,u+=du,v+=dv){
    const l=1-u-v
    if(l<-.00001||u<-.00001||v<-.00001)continue
    const index=py*w+px,z=l*screen[i+2]+u*screen[j+2]+v*screen[k+2]
    if(z<=depth[index])continue
    depth[index]=z
    for(let b=3;b<6;b++)pixels[index*4+b-3]=l*screen[i+b]+u*screen[j+b]+v*screen[k+b]
    pixels[index*4+3]=255
   }
  }
 }
 return (ctx,angle,t,res)=>{
  const scale=Math.max(1,Math.min(2,2*res)),w=Math.ceil(610*scale),h=Math.ceil(166*scale)
  if(layer.width!==w||layer.height!==h){
   layer.width=w;layer.height=h;image=g.createImageData(w,h);depth=new Float32Array(w*h)
  }
  depth.fill(-Infinity);image.data.fill(0)
  const cos=Math.cos(angle),sin=Math.sin(angle),tilt=.25*(1-t),ct=Math.cos(tilt),st=Math.sin(tilt)
  for(let i=0,j=0;i<mesh.length;i+=9,j+=6){
   const x=mesh[i],y=mesh[i+1]*cos-mesh[i+2]*sin,z=mesh[i+1]*sin+mesh[i+2]*cos
   screen[j]=w/2+scale*(x*ct+st*z)
   screen[j+1]=h/2+scale*y
   screen[j+2]=z*ct-st*x
   const ny=mesh[i+4]*cos-mesh[i+5]*sin,nz=mesh[i+4]*sin+mesh[i+5]*cos
   const a=mesh[i+3]*ct+st*nz,b=nz*ct-st*mesh[i+3]
   const light=.64+.43*Math.max(0,-.12*a-.69*ny+.71*b)
   const spec=Math.max(0,-.065*a-.37*ny+.926*b),s4=spec*spec*spec*spec
   const sheen=68*s4*s4*s4*s4*s4
   const fog=.14*(1-z/80)
   for(let m=0;m<3;m++)screen[j+3+m]=(mesh[i+6+m]*light+sheen)*(1-fog)+fog*237
  }
  for(let i=0;i<tri.length;i+=3)triangle(tri[i]*6,tri[i+1]*6,tri[i+2]*6,w,h)
  g.putImageData(image,0,0)
  ctx.scale(1-.08*t,1-t)
  ctx.drawImage(layer,-305,-83,610,166)
 }
}
function update(){
const small=compact()
host.toggleAttribute('compact',small)
let raw=small?manual:clamp(scrollY/Math.max(1,story.offsetHeight-scene.offsetHeight))*4,i=Math.round(raw)
if(!small)manual=i
progress=reduce.matches?i:raw
if(i!==stage||small!==display.compact){display.compact=small;display(i)}
let p=progress,m=ease((p-1.17)/.62),f=ease((p-2.27)/.48),q=ease((p-3.18)/.5)
circuit.style.opacity=ease((p-.52)/.36)*(1-f)
circuit.setAttribute('transform','translate(0 '+(-145*m)+')')
guides.style.opacity=labels.style.opacity=1-m
symbols.setAttribute('transform','translate(300 240) scale('+(1-.19*m)+') translate(-300 -240)')
symbols.style.opacity=1-.32*m;expression.style.opacity=m*(1-f)
math.style.opacity=f*(1-q);graph.style.opacity=q
curve.setAttribute('stroke-dasharray',ease((p-3.45)/.53)+' 2')

draw();move()
}
let clock=3.9
function beads(group,count,id,scale){
for(let i=0;i<count;i++){
let el=document.createElementNS('http://www.w3.org/2000/svg','use')
el.setAttribute('href','#'+id);group.append(el)
}
return fn=>{for(let i=0;i<count;i++){
let [x,y,amount=1]=fn(i/(count-1),i)
group.children[i].setAttribute('transform','translate('+x+' '+y+') scale('+scale*amount+')')
}}
}
const trail=beads(nascent,39,'c',.76),strand=beads(message,52,'c',.79),peptide=beads(chain,14,'n',.85)
function move(){
if(progress<1.17||progress>2.76)return
let time=reduce.matches?4.7:clock,cycle=(time%9)/9
let u=clamp((cycle-.075)/.75),step=u*.76+.24*ease(u)
let x=129+341*step,y=95+1.5*Math.sin(12*Math.PI*u)
let alpha=ease(cycle/.065)*(1-ease((cycle-.855)/.1))
poly.style.opacity=alpha
poly.setAttribute('transform','translate('+x+' '+(y-20*(1-alpha))+') rotate('+(2*Math.sin(u*19))+')')
let drop=ease((cycle-.83)/.15)
nascent.style.opacity=(1-drop)*ease(cycle/.1)
trail((t,i)=>{
let v=t
return [x-27-224*v+12*Math.sin(v*15),y+18+67*(1-Math.exp(-7*v))+13*Math.sin(v*18)+drop*58,clamp(39*step-i)]
})
strand(t=>[159+348*t,254+11*Math.sin(9*Math.PI*t+.4*Math.sin(time))])
let v=(time%6)/6,r=184+291*v,fade=ease(v/.07)*(1-ease((v-.91)/.08))
ribo.style.opacity=chain.style.opacity=fade
let ry=254+11*Math.sin(9*Math.PI*(r-159)/348+.4*Math.sin(time))
ribo.setAttribute('transform','translate('+r+' '+ry+')')
peptide((t,i)=>[r-13*Math.sin(8*t)-22*t,ry+25+84*t,clamp(17*v-i)])
}
function motion(){
pause.hidden=reduce.matches;let off=paused||reduce.matches
pause.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16"><path d="'+(off?'M3 1L15 8L3 15Z':'M3 1H6V15H3ZM10 1H13V15H10Z')+'"/></svg>'
pause.title=off?'Play motion':'Pause motion';pause.setAttribute('aria-label',pause.title)
}
pause.onclick=()=>{paused=!paused;motion()}
let last=0
function animate(now){if(now-last>32){if(!paused&&!reduce.matches){phase+=Math.min(now-last,60)*.00036;if(progress<.83&&host.getBoundingClientRect().bottom>0)draw();if(stage===2&&host.getBoundingClientRect().bottom>0){clock+=Math.min(now-last,60)/1000;move()}}last=now}requestAnimationFrame(animate)}
reduce.onchange=()=>{motion();update()};addEventListener('scroll',update,{passive:true});addEventListener('resize',update);motion();update();requestAnimationFrame(animate)

})()
