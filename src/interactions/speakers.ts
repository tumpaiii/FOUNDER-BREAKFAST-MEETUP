import speaker1 from '@/assets/images/speaker-1.jpg';
import speaker2 from '@/assets/images/speaker-2.jpg';
import speaker3 from '@/assets/images/speaker-3.jpg';
import speaker4 from '@/assets/images/speaker-4.jpg';
import speaker5 from '@/assets/images/speaker-5.jpg';

export function speakers(signal: AbortSignal) {
  const root=document.querySelector<HTMLElement>('.breakfast-speakers');
  if(!root)return;
  const topics=[
    ["The first customer", "Finding the people who need what you’re building.", "A conversation about testing an idea, listening to early customers, and earning the first sale."],
    ["Building your team", "Finding the right people for the journey.", "Explore early hiring decisions, working with a cofounder, and building a team you trust."],
    ["A founder’s journey", "The decisions behind building a business.", "An open conversation about getting started, learning through setbacks, and finding your own path."],
    ["Growing thoughtfully", "Building a business at a sustainable pace.", "Discuss priorities, growth decisions, and making room for life alongside your business."],
    ["Your next chapter", "Turning a useful conversation into a next step.", "Bring a question, share what you are learning, and explore the next step with fellow founders."]
  ];
  const photos = [speaker1, speaker2, speaker3, speaker4, speaker5];
  const profiles=[
    ["Alex Morgan", "Founder, Northstar Labs"],
    ["Jordan Lee", "Startup Founder & Product Strategist"],
    ["Taylor Bennett", "Founder, Common Ground Studio"],
    ["Casey Rivera", "Entrepreneur & Community Builder"],
    ["Riley Parker", "Founder, Next Chapter Ventures"]
  ];
  const dialog=document.querySelector<HTMLDialogElement>('.speaker-dialog');
  document.querySelectorAll<HTMLElement>('[data-speaker]').forEach(button=>{
    button.addEventListener('click',()=>{
      const i=Number(button.dataset.speaker);
      const title=document.querySelector<HTMLElement>('#speaker-dialog-title');
      const ann=document.querySelector<HTMLElement>('.speaker-announcement');
      const desc=document.querySelector<HTMLElement>('#speaker-dialog-description');
      const photo=document.querySelector<HTMLImageElement>('#speaker-dialog-photo');
      if(title)title.textContent=profiles[i][0];
      if(ann)ann.textContent=profiles[i][1];
      if(desc)desc.textContent=topics[i][2];
      if (photo) {
        photo.src = photos[i];
        photo.alt = `Portrait of ${profiles[i][0]}`;
      }
      if(dialog)dialog.showModal();
    });
  });
  dialog?.querySelector<HTMLElement>('.speaker-close')?.addEventListener('click',()=>dialog.close());
  dialog?.addEventListener('click',e=>{
    if(e instanceof MouseEvent && e.target===dialog){
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
    }
  });
  document.documentElement.classList.add('speakers-ready');
  const obs=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('speaker-visible');obs.unobserve(entry.target)}
  },{threshold:.08});
  signal.addEventListener('abort', () => obs.disconnect(), { once: true });
  root.querySelectorAll<HTMLElement>('.speaker-intro,.speaker-marquee').forEach(e=>obs.observe(e));
}
