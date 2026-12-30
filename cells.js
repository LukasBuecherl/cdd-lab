// The same normalized step response as on the home page, shown as a percent.
function glow(rate,t){return Math.round(100*(1-Math.exp(-rate*t)))}
function cell(level,type){
 const edge=type?'var(--accent)':'var(--ink)',fill=type?'#ffba80':'#9cbddb';
 let bits='';
 for(let j=0;j<20;j++){
 const a=j*2.399,r=56+(j%3)*7,x=100+r*Math.cos(a),y=98+r*Math.sin(a);
 bits+='<circle cx="'+x+'" cy="'+y+'" r="'+(j%3+2)+'" fill="'+edge+'" opacity=".43"/>'
 }
 return `<svg viewBox="0 0 200 200" aria-hidden="true">
 <circle cx="100" cy="98" r="95" fill="${fill}" opacity="${level/140}"/>
 <circle cx="100" cy="98" r="82" fill="#fffdf6" stroke="${edge}" stroke-width="4"/>
 <circle cx="100" cy="98" r="76" fill="${fill}" opacity="${level/100}"/>${bits}
 <g fill="var(--ink)"><ellipse cx="76" cy="95" rx="6" ry="9"/><ellipse cx="124" cy="95" rx="6" ry="9"/></g>
 <path d="M88 111Q100 126 112 111" stroke="var(--ink)" stroke-width="5" stroke-linecap="round" fill="none"/>
 <path d="M54 60Q64 46 83 42" stroke="white" stroke-width="9" stroke-linecap="round" fill="none"/>
 ${type?'<path d="M153 27l5 -15 5 15 15 5-15 5-5 15-5-15-15-5Z" fill="var(--accent)"/>':'<circle cx="45" cy="35" r="11" fill="var(--ink)" stroke="white" stroke-width="3"/>'}</svg>`
}
