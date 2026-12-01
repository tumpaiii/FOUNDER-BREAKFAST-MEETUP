export function navigation(signal: AbortSignal) {
  const nav=document.querySelector<HTMLElement>('.site-nav');
  if(!nav)return;
  const menu=nav.querySelector<HTMLElement>('.site-menu'),links=nav.querySelector<HTMLElement>('.site-links'),plan=nav.querySelector<HTMLDetailsElement>('.nav-plan');
  const page=location.pathname.split('/').pop()||'index.html';
  nav.querySelectorAll<HTMLElement>('a').forEach(a=>{
    if(a.getAttribute('href')===page)a.setAttribute('aria-current','page')
  }, { signal });
  if(['venue.html','agenda.html','tickets.html','faq.html'].includes(page)&&plan){
    plan.classList.add('is-current');
  }
  if(menu && links){
    menu.addEventListener('click',()=>{
      const open=menu.getAttribute('aria-expanded')!=='true';
      menu.setAttribute('aria-expanded',String(open));
      menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
      links.classList.toggle('is-open',open);
    }, { signal });
  }
  document.addEventListener('click',e=>{
    if(e.target instanceof Node && !nav.contains(e.target)){
      if(plan)plan.open=false;
      if(links)links.classList.remove('is-open');
      if(menu)menu.setAttribute('aria-expanded','false');
    }
  }, { signal });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if(plan)plan.open=false;
      if(links)links.classList.remove('is-open');
      if(menu){
        menu.setAttribute('aria-expanded','false');
        menu.setAttribute('aria-label','Open navigation');
      }
    }
  }, { signal });
}
