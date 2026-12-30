const lab={name:"Cellular Dynamics & Design",logo:"mark.svg"};
document.querySelectorAll('[data-lab]').forEach(el=>el.textContent=lab.name);
document.querySelectorAll('[data-mark]').forEach(el=>el.src=lab.logo);
document.title=document.title.replace('Lab home',lab.name);
