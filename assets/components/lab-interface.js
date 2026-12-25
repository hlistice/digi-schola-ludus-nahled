/* DSL Lab Interface – reusable, DOM-only navigation. */
(function(){
 function create(root,opts={}){
  const panels=[...root.querySelectorAll('[data-lab-panel]')],steps=[...root.querySelectorAll('[data-lab-step]')];let active=0,limit=0;
  function show(index,{focus=true}={}){if(!Number.isInteger(index)||index<0||index>=panels.length||index>limit)return false;active=index;panels.forEach((p,i)=>{p.hidden=i!==index;});steps.forEach((s,i)=>{s.disabled=i>limit;if(i===index)s.setAttribute('aria-current','step');else s.removeAttribute('aria-current');s.classList.toggle('completed',i<index);});const status=root.querySelector('[data-lab-progress]');if(status)status.textContent='Fáze '+(index+1)+' z '+panels.length;opts.onChange?.(index);if(focus){const heading=panels[index].querySelector('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}root.scrollIntoView({block:'start',behavior:'instant'});}return true;}
  function unlock(index){limit=Math.max(limit,index);steps.forEach((s,i)=>s.disabled=i>limit);}
  function reset(index=0){limit=index;show(index,{focus:false});}
  steps.forEach((s,i)=>s.addEventListener('click',()=>show(i)));show(0,{focus:false});return {show,unlock,reset,get active(){return active;}};
 }window.DSLLabInterface={create};
})();
