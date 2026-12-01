export function communityMoment(signal: AbortSignal) {
  const section=document.querySelector<HTMLElement>('.community-moment');
  if(!section)return;
  const title=section.querySelector<HTMLElement>('.moment-title-wrap'),
        photos=[...section.querySelectorAll<HTMLElement>('.moment-photo')],
        reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(v: number)=>Math.max(0,Math.min(1,v));
  let queued=false;
  function update(){
    queued=false;
    if(reduced.matches){
      if(title)title.style.cssText='';
      photos.forEach(p=>p.style.transform='');
      return;
    }
    if (signal.aborted || !section) return;
    const rect=section.getBoundingClientRect();
    const progress=clamp((innerHeight-rect.top)/(innerHeight*.88));
    const ease=1-Math.pow(1-progress,3);
    if(title){
      title.style.opacity=String(clamp(progress*1.5));
      title.style.transform='scale('+(.2+.8*ease)+')';
    }
    const targets=innerWidth<=760?[[-36,-30],[36,-30],[-36,30],[36,30]]:[[-38,-25],[34,-26],[-38,26],[36,22]];
    photos.forEach((photo,i)=>{
      if(targets[i]){
        photo.style.transform='translate('+targets[i][0]*ease+'vw,'+targets[i][1]*ease+'vh)';
      }
    });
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
