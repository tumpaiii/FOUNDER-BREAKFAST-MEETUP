export function breakfastCities(signal: AbortSignal) {
  const section=document.querySelector<HTMLElement>('.breakfast-cities');
  if(!section)return;
  document.documentElement.classList.add('cities-ready');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const cards=[...section.querySelectorAll<HTMLElement>('.city-stack-card')],
        reel=section.querySelector<HTMLElement>('.city-index-reel'),
        bar=section.querySelector<HTMLElement>('.city-progress>span');
  const clamp=(v: number)=>Math.max(0,Math.min(1,v));
  let queued=false;
  function update(){
    queued=false;
    if (signal.aborted || !section) return;
    const box=section.getBoundingClientRect();
    if(box.top<innerHeight*.9)section.classList.add('city-in-view');
    if(innerWidth<=760||reduced.matches){
      cards.forEach(c=>{
        c.style.transform='none';
        c.style.visibility='visible';
        c.inert=false;
        c.removeAttribute('aria-hidden');
      });
      return;
    }
    const pin=section.querySelector<HTMLElement>('.city-pin');
    const top=pin ? parseFloat(getComputedStyle(pin).top)||100 : 100;
    const range=section.offsetHeight-594-130-top;
    const progress=clamp((-box.top+top-130)/range);
    const unit=Math.min(2,progress*2.6);
    const base=Math.min(2,Math.floor(unit));
    const t=base===2?0:clamp((unit-base-.50)/.50);
    const active=Math.min(2,base+(t>.5?1:0));
    cards.forEach((card,i)=>{
      let y=0,scale=1,visible=true;
      if(i<base){y=-105;visible=false;}
      else if(i===base){y=-105*t;}
      else if(i===base+1){y=105*(1-t);scale=.25+.75*t;visible=t>0;}
      else{y=105;scale=.25;visible=false;}
      card.style.transform='translateY('+y+'%) scale('+scale+')';
      card.style.visibility=visible?'visible':'hidden';
      card.inert=i!==active;
      card.setAttribute('aria-hidden',String(i!==active));
    });
    if(reel){
      const spans = reel.querySelectorAll<HTMLElement>('span');
      spans.forEach((s, idx) => s.classList.toggle('is-active', idx === active));
    }
    if(bar)bar.style.width=(Math.min(1,(base+1+t)/3)*100)+'%';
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
