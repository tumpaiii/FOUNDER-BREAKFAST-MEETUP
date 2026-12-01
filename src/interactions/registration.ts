export function registration(signal: AbortSignal) {
  const form=document.querySelector<HTMLFormElement>('#registration-form');
  if(!form)return;
  const city=form.querySelector<HTMLSelectElement>('#city'),ticket=form.querySelector<HTMLSelectElement>('#ticket'),params=new URLSearchParams(location.search);
  if (!city || !ticket) return;
  const plans: Record<string, { name: string; price: number; guests: number }> = {single:{name:'Single Seat',price:29,guests:1},pair:{name:'Founder Pair',price:49,guests:2},table:{name:'Table of Four',price:89,guests:4}};
  const venues: Record<string, string> = {'New York':'The Hoxton, Williamsburg','Austin':'The LINE Austin','San Francisco':'The Jay, Autograph Collection'};
  const requestedCity = params.get('city');
  const requestedTicket = params.get('ticket');
  if (requestedCity && Object.hasOwn(venues, requestedCity)) city.value = requestedCity;
  if (requestedTicket && Object.hasOwn(plans, requestedTicket)) ticket.value = requestedTicket;
  const update = () => {
    const p=plans[ticket.value]||plans.single;
    const cityEl=document.querySelector<HTMLElement>('#summary-city');
    const venueEl=document.querySelector<HTMLElement>('#summary-venue');
    const ticketEl=document.querySelector<HTMLElement>('#summary-ticket');
    const guestsEl=document.querySelector<HTMLElement>('#summary-guests');
    const priceEl=document.querySelector<HTMLElement>('#summary-price');
    if(cityEl)cityEl.textContent=city.value+' Breakfast';
    if(venueEl)venueEl.textContent=venues[city.value];
    if(ticketEl)ticketEl.textContent=p.name;
    if(guestsEl)guestsEl.textContent=p.guests+(p.guests===1?' guest':' guests');
    if(priceEl)priceEl.textContent='$'+p.price;
  };
  city.addEventListener('change', update, { signal });
  ticket.addEventListener('change', update, { signal });
  update();
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    const p=plans[ticket.value]||plans.single,data=new FormData(form);
    const fields=[['Name',data.get('full_name')],['Email',data.get('email')],['Company / project',data.get('company')||'—'],['Location',city.value],['Venue',venues[city.value]],['Ticket',p.name+' · '+p.guests+(p.guests===1?' guest':' guests')],['Total','$'+p.price+' USD'],['Notes',data.get('notes')||'—']];
    const dl=document.querySelector<HTMLElement>('#review-details');
    if(dl){
      dl.replaceChildren();
      fields.forEach(([label,value])=>{
        const dt=document.createElement('dt'),dd=document.createElement('dd');
        dt.textContent=String(label);dd.textContent=String(value ?? '');
        dl.append(dt,dd);
      });
    }
    form.hidden=true;
    const rev=document.querySelector<HTMLElement>('#registration-review');
    if(rev){
      rev.hidden=false;
      document.querySelector<HTMLElement>('#review-title')?.focus();
    }
  }, { signal });
  document.querySelector<HTMLElement>('#edit-registration')?.addEventListener('click',()=>{
    form.hidden=false;
    const rev=document.querySelector<HTMLElement>('#registration-review');
    if(rev)rev.hidden=true;
    document.querySelector<HTMLElement>('#full-name')?.focus();
  }, { signal });
}
