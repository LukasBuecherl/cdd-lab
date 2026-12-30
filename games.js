const $=id=>document.getElementById(id);
const rounds=[[1,2],[.5,1.5],[1.5,3]];
const times=[0,.5,.7,1.1,4];
const tabs=['photo','match','watch'];
const names=['Dot','Spark'];
let game=0,n=0,solved=false,order;
function readings(t){return rounds[n].map(r=>glow(r,t))}
function pair(values,labels){
 $('pair').innerHTML=values.map((v,i)=>'<div>'+cell(v,i)+'<b>'+names[i]+(labels?' · '+v+'%':'')+'</b>'+(labels?'<div class="bar"><i style="width:'+v+'%"></i></div>':'')+'</div>').join('');
}
function photo(t){
 const v=readings(t);
 $('clock').textContent='Time '+t.toFixed(1);
 pair(v,true);
 return v;
}
function buttons(labels,fn){
 $('choices').replaceChildren();
 labels.forEach((s,i)=>{
  const b=document.createElement('button');
  b.textContent=s;
  b.onclick=()=>{
   if(solved)return;
   for(const a of $('choices').children)a.setAttribute('aria-pressed',String(a===b));
   fn(i);
  };
  $('choices').append(b);
 });
}
function win(msg){
 solved=true;
 for(const b of $('choices').children)b.setAttribute('aria-disabled','true');
 $('feedback').textContent=msg;
 $('next').hidden=false;
 $('next').textContent=n<rounds.length-1?'Next round →':['Try Mystery Cell →','Try Signal Watch →','Play Photo Hunt again ↻'][game];
}
function hunt(){
 $('goal').textContent='When is the gap biggest?';
 $('hint').textContent='Pick a time to take a photo. Which of these five times shows the biggest gap? Compare your shots below the cells.';
 photo(0);
 $('meter').textContent='Both start dark. 100% is full brightness.';
 const gaps=times.map(t=>{const [dot,spark]=readings(t);return spark-dot});
 const best=gaps.indexOf(Math.max(...gaps));
 const shots=new Set();
 buttons(times.map(t=>t.toFixed(1)),i=>{
  const [dot,spark]=photo(times[i]);
  $('meter').textContent=spark+' − '+dot+' = '+gaps[i]+' points';
  shots.add(i);
  const answer='Dot '+dot+'%, Spark '+spark+'%. Gap of '+gaps[i]+' points. ';
  if(gaps[i]===gaps[best]){
   win(answer+(n===2?'You caught all three! Changing the cells’ speeds changed the best photo time.':'You found the widest gap! After this, Dot starts catching up.'));
  }else $('feedback').textContent=answer+(i<best?'Try a little later. Give Spark time to pull ahead.':'Try an earlier photo. Dot is catching up.');
  $('photos').innerHTML=times.map((t,j)=>solved||shots.has(j)?'<span class="'+(solved&&best===j?'found':'')+'">At '+t.toFixed(1)+'<b>'+gaps[j]+' pts</b></span>':'').join('');
 });
}
function mystery(){
 const secret=order[n],middle=[.7,1.1,.5][n];
 $('goal').textContent='Which photo holds a clue?';
 $('hint').textContent='A mystery cell glows like Dot or Spark. Choose a photo that can tell the two apart.';
 photo(0);
 $('meter').textContent='Mystery cell · 0% at the start';
 buttons(['Start','Middle','End'],i=>{
  const t=[0,middle,12][i],v=photo(t),reading=v[secret];
  $('meter').textContent='Mystery cell · '+reading+'% at time '+t.toFixed(1);
  if(v[0]===v[1]){
   $('feedback').textContent='All three show '+reading+'% in this photo. Try a different time to find a difference.';
   return;
  }
  $('goal').textContent='Who matches the mystery cell?';
  $('hint').textContent='The mystery cell reads '+reading+'%. Compare it with Dot and Spark in the same photo.';
  $('feedback').textContent='';
  buttons(names,j=>{
   if(j===secret)win(names[j]+' and the mystery cell both read '+reading+'%. '+(n===2?'Three mysteries solved! A middle photo showed what the last one hid.':'That earlier photo gave you the clue.'));
   else $('feedback').textContent=names[j]+' reads '+v[j]+'%. Find the cell that reads '+reading+'%.';
  });
  $('goal').focus();
 });
}
function watch(){
 const [pause,limit]=[[2,1],[2,2],[1,2]][n];
 const beats=Array.from({length:7},(_,i)=>i<2||i>=2+pause);
 $('clock').textContent='Dot’s message · 7 beats';
 pair([100,100],false);
 $('beats').innerHTML=beats.map((on,i)=>'<span class="'+(on?'on':'off')+'">'+(i+1)+'<small>'+(on?'On':'Off')+'</small></span>').join('');
 $('meter').textContent='Spark can wait '+limit+(limit===1?' beat':' beats');
 $('goal').textContent='Will Spark keep glowing?';
 $('hint').textContent='Dot sends a message every beat. Count the “Off” beats in a row. Spark stops glowing only if the pause is longer than its waiting time.';
 buttons(['Keeps glowing','Stops glowing'],i=>{
  const stops=pause>limit;
  const why='The pause lasts '+pause+(pause===1?' beat':' beats')+'. Spark can wait '+limit+(limit===1?' beat. ':' beats. ');
  if(Boolean(i)!==stops){
   $('feedback').textContent=why+(pause===limit?'A pause exactly as long as the waiting time is OK. Try again.':'Is the pause longer than the wait? Try again.');
   return;
  }
  if(stops){
   pair([0,0],false);
   $('clock').textContent='At beat '+(3+limit)+' · Spark goes dark';
  }else $('clock').textContent='At beat 7 · Spark stayed bright';
  win(why+['Spark goes dark before the message returns.','Same pause, longer wait! This time Spark stays bright.','You solved all three! Can you draw a message that would make Spark go dark?'][n]);
 });
}
function play(){
 solved=false;
 $('next').hidden=true;
 for(const id of ['feedback','photos','beats'])$(id).replaceChildren();
 $('round').textContent='Round '+(n+1)+' of '+rounds.length;
 [hunt,mystery,watch][game]();
}
function start(g){
 game=g;n=0;
 order=Math.random()<.5?[0,1,0]:[1,0,1];
 tabs.forEach((id,i)=>$(id).setAttribute('aria-pressed',String(i===g)));
 play();
}
tabs.forEach((id,i)=>$(id).onclick=()=>{start(i);$('goal').focus({preventScroll:true})});
$('reset').onclick=()=>{start(game);$('goal').focus()};
$('next').onclick=()=>{
 if(!solved)return;
 if(n<rounds.length-1){n++;play()}else start((game+1)%tabs.length);
 $('goal').focus({preventScroll:true});
 $('play').scrollIntoView({block:'nearest'});
};
function openPanel(){if(['#teacher','#math'].includes(location.hash))$(location.hash.slice(1)).open=true}
addEventListener('hashchange',openPanel);
openPanel();start(0);
let guideWasOpen;
addEventListener('beforeprint',()=>{guideWasOpen=$('teacher').open;$('teacher').open=true});
addEventListener('afterprint',()=>{$('teacher').open=guideWasOpen});
