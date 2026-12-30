function plot(el,t,speed=2,threshold=null){
 const X=u=>60+u*128,Y=v=>305-v*122;
 const path=d=>Array.from({length:161},(_,i)=> (i?'L':'M')+X(i/40)+' '+Y(2*(1-Math.exp(-d*i/40)))).join(' ');
 let s='<svg viewBox="0 0 610 476" role="img" aria-label="Two model responses approach 2. The faster response reaches 1.5 when the slower one reaches 1 at time ln 2."><g font-family="Inter" font-size="20" fill="var(--ink)">';
 for(let n of [0,1,2])s+='<path d="M60 '+Y(n)+'h512" stroke="#bbc4cd" stroke-dasharray="5 6"/><text x="34" y="'+(Y(n)+6)+'">'+n+'</text>';
 s+='<text x="60" y="28">Model output</text><text x="316" y="372" text-anchor="middle">Time (arbitrary units)</text>';
 for(let n=0;n<=4;n++)s+='<text x="'+X(n)+'" y="333" text-anchor="middle">'+n+'</text>';
 s+='<path d="M'+X(t)+' 54V305" stroke="#58697a" stroke-width="1.5"/>';
 if(threshold!==null){
   s+='<path d="M60 '+Y(threshold)+'h512" stroke="#58697a" stroke-dasharray="2 7" stroke-linecap="round" stroke-width="3"/>';
 }
 for(let d of [1,speed]){
 let col=d===1?'var(--ink)':'var(--accent)',v=2*(1-Math.exp(-d*t));
 s+='<path d="'+path(d)+'" fill="none" stroke="'+col+'" stroke-width="4" '+(d!==1?'stroke-dasharray="10 5"':'')+'/>'+(d!==1?'<rect x="'+(X(t)-7)+'" y="'+(Y(v)-7)+'" width="14" height="14" stroke="var(--paper)" stroke-width="2" fill="'+col+'"/>':'<circle cx="'+X(t)+'" cy="'+Y(v)+'" r="7" stroke="var(--paper)" stroke-width="2" fill="'+col+'"/>' );
 s+='<path d="M115 '+(d===1?408:447)+'h48" stroke="'+col+'" stroke-width="4" '+(d!==1?'stroke-dasharray="10 5"':'')+'/>';
 s+='<text x="187" y="'+(d===1?416:455)+'" font-size="25" fill="'+col+'" font-weight="bold">'+(d===1?'Slower':'Faster')+' response   '+v.toFixed(2)+'</text>';
 }
 s=s.replace(/aria-label="[^"]*"/,'aria-label="Time '+t.toFixed(3)+'. Slower, solid line, circle '+(2*(1-Math.exp(-t))).toFixed(2)+'. Faster, dashed line, square '+(2*(1-Math.exp(-speed*t))).toFixed(2)+'."');
 el.innerHTML=s+'</g></svg>'
}
document.querySelectorAll('.plot').forEach(el=>plot(el,Math.log(2)));
