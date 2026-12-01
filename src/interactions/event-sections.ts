import sanFrancisco from '@/assets/images/usa-san-francisco.jpg';
import austin from '@/assets/images/usa-austin.jpg';
import newYork from '@/assets/images/usa-new-york.jpg';

export function eventSections() {
  const venues=[
    {"city": "New York", "state": "New York", "name": "The Hoxton, Williamsburg", "address": "97 Wythe Avenue, Brooklyn, NY 11249, USA", "url": "https://thehoxton.com/williamsburg/"},
    {"city": "Austin", "state": "Texas", "name": "The LINE Austin", "address": "111 East Cesar Chavez, Austin, TX 78701, USA", "url": "https://www.thelinehotel.com/austin/"},
    {"city": "San Francisco", "state": "California", "name": "The Jay, Autograph Collection", "address": "433 Clay Street, San Francisco, CA 94111, USA", "url": "https://www.marriott.com/en-us/hotels/sfokd-the-jay-autograph-collection/overview/"}
  ];

  const venueImages=[
    newYork,
    austin,
    sanFrancisco
  ];

  document.querySelectorAll<HTMLElement>('[data-venue]').forEach(b=>b.addEventListener('click',()=>{
    const idx=Number(b.dataset.venue);
    const v=venues[idx];
    document.querySelectorAll<HTMLElement>('[data-venue]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    const loc=document.querySelector<HTMLElement>('#venue-location');
    const name=document.querySelector<HTMLElement>('#venue-name');
    const addr=document.querySelector<HTMLElement>('#venue-address');
    const map=document.querySelector<HTMLAnchorElement>('#venue-map');
    const off=document.querySelector<HTMLAnchorElement>('#venue-official');
    const bgImg=document.querySelector<HTMLImageElement>('#venue-backdrop-img');
    if (bgImg && venueImages[idx]) {
      bgImg.src = venueImages[idx];
      bgImg.alt = `City view of ${v.city}`;
    }
    if(loc)loc.textContent=v.city+', '+v.state+', USA';
    if(name)name.textContent=v.name;
    if(addr)addr.textContent=v.address;
    if(map)map.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(v.name+' '+v.address);
    if(off)off.href=v.url;
  }));

  const panels=[...document.querySelectorAll<HTMLElement>('.agenda-panel')];
  function activate(p: HTMLElement){
    panels.forEach(x=>{
      x.classList.toggle('active',x===p);
      x.setAttribute('aria-pressed',String(x===p));
    });
  }
  panels.forEach(p=>{
    p.addEventListener('pointerenter',()=>{
      if(matchMedia('(hover:hover)').matches)activate(p);
    });
    p.addEventListener('focus',()=>activate(p));
    p.addEventListener('click',()=>activate(p));
  });

  const faqs=[...document.querySelectorAll<HTMLElement>('.faq-pill')];
  faqs.forEach(item=>{
    const btn=item.querySelector<HTMLElement>('button');
    if(!btn)return;
    btn.addEventListener('click',()=>{
      const open=!item.classList.contains('is-open');
      faqs.forEach(x=>{
        const active=x===item&&open;
        x.classList.toggle('is-open',active);
        x.querySelector<HTMLElement>('button')?.setAttribute('aria-expanded',String(active));
        const ans=x.querySelector<HTMLElement>('.faq-answer');
        if(ans)ans.inert=!active;
      });
    });
  });
  faqs.forEach(x=>{
    const ans=x.querySelector<HTMLElement>('.faq-answer');
    if(ans)ans.inert=!x.classList.contains('is-open');
  });
}
