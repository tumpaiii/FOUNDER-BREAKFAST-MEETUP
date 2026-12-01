export function tableAbout(signal: AbortSignal) {
  const section=document.querySelector<HTMLElement>('.table-about');
  if(!section)return;
  document.documentElement.classList.add('stage-js');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const counters=[...section.querySelectorAll<HTMLElement>('.count-value')];
  const played=new WeakSet();
  function count(el: Element){
    if(played.has(el))return;
    played.add(el);
    const target=Number(el.getAttribute('data-number'));
    if(reduced.matches){el.textContent=String(target);return;}
    const duration=1800;
    const start=performance.now();
    function frame(now: number){
      if (signal.aborted) return;
      const p=Math.min(1,(now-start)/duration);
      el.textContent=String(Math.floor(target*(1-Math.pow(1-p,3))));
      if(p<1)requestAnimationFrame(frame);
      else el.textContent=String(target);
    }
    el.textContent='0';
    requestAnimationFrame(frame);
  }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  },{threshold:.12});
  section.querySelectorAll<HTMLElement>('.stage-reveal').forEach(el=>observer.observe(el));
  const counterObserver=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      count(entry.target);
      counterObserver.unobserve(entry.target);
    }
  },{threshold:.7});
  signal.addEventListener('abort', () => {
    observer.disconnect();
    counterObserver.disconnect();
  }, { once: true });
  counters.forEach(el=>counterObserver.observe(el));
  const image=section.querySelector<HTMLElement>('.table-image');
  const heading=section.querySelector<HTMLElement>('.table-heading');
  const highlight=section.querySelector<HTMLElement>('.table-highlight');
  let queued=false;
  const clamp=(v: number)=>Math.max(0,Math.min(1,v));
  function update(){
    queued=false;
    if (signal.aborted || !section) return;
    if(heading && highlight){
      const h=heading.getBoundingClientRect();
      const fill=reduced.matches?1:clamp((innerHeight*.78-h.top)/(innerHeight*.43));
      highlight.style.setProperty('--highlight-progress',(fill*100)+'%');
    }
    if(!image)return;
    if(innerWidth<=760||reduced.matches){
      image.style.cssText='';
      return;
    }
    const offset=-section.getBoundingClientRect().top;
    const topElem=section.querySelector<HTMLElement>('.table-top');
    const start=120+(topElem?topElem.offsetHeight:300);
    const progress=clamp((offset-start+innerHeight*.15)/(innerHeight*1.2));
    const move=Math.min(1,progress*4);
    const grow=Math.max(0,(progress-.2)/.8);
    image.style.width=(30+70*grow)+'%';
    image.style.height=(35+60*grow)+'vh';
    image.style.transform='translateY('+(-295*(1-move))+'px)';
  }
  function request(){
    if(!queued){
      queued=true;
      requestAnimationFrame(update);
    }
  }
  addEventListener('scroll',request,{passive:true, signal});
  addEventListener('resize',request,{ signal });
  reduced.addEventListener('change',request,{ signal });
  update();
}
