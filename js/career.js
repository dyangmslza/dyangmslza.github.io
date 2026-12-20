// Progressive enhancement: all career details remain readable without JS.
const careerTabs = document.querySelector('.career-tabs');
if (careerTabs) {
  const tabs = [...careerTabs.querySelectorAll('button')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  if (panels.every(Boolean)) {
    careerTabs.setAttribute('role', 'tablist');
    tabs.forEach((tab,i) => {
      tab.setAttribute('role','tab');
      panels[i].setAttribute('role','tabpanel');
      panels[i].setAttribute('aria-labelledby',tab.id);
      panels[i].tabIndex=0;
      tab.addEventListener('click',()=>activate(i));
      tab.addEventListener('keydown',event=>{
        const next = {ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[event.key];
        if(next!==undefined){event.preventDefault();activate(next);tabs[next].focus();}
      });
    });
    function activate(index){tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;panels[i].hidden=i!==index;});}
    activate(1);
    careerTabs.hidden=false;
  }
}
