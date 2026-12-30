const speedControl=document.querySelector('#speed'),momentControl=document.querySelector('#moment');
function updateModel(){
 const s=Number(speedControl.value),t=Number(momentControl.value);
 plot(document.querySelector('.plot'),t,s);
 document.querySelector('#factor').value=s.toFixed(1)+'×';
 document.querySelector('#timeValue').value=t.toFixed(3);
 document.querySelector('#reading').textContent='Gap at this time · '+(2*(Math.exp(-t)-Math.exp(-s*t))).toFixed(3);
}
for(const control of [speedControl,momentControl])control.addEventListener('input',updateModel);
document.querySelector('#best').onclick=()=>{
 const s=Number(speedControl.value);
 momentControl.value=(Math.log(s)/(s-1)).toFixed(3);
 updateModel();
};
document.querySelector('#restart').onclick=()=>{speedControl.value=2;momentControl.value=2;updateModel()};
updateModel();
