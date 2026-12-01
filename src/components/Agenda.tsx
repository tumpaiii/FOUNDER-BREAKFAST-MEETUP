import Badge from './ui/Badge';
import type { CSSProperties } from 'react';
import breakfastCity0 from '@/assets/images/breakfast-city-0.jpg';
import breakfastCity1 from '@/assets/images/breakfast-city-1.jpg';
import breakfast from '@/assets/images/breakfast.jpg';
import communityGathering from '@/assets/images/community-gathering.jpg';

export default function Agenda() {
  return (
    <section className="morning-agenda event-section" id="agenda">
      <div className="event-heading">
        <Badge className="eyebrow">Your morning, thoughtfully planned</Badge>
        <h2>A little structure.<br />A lot of possibility.</h2>
        <p>A suggested 9:00–10:30 AM breakfast, in each city’s local time.</p>
      </div>
      <div className="agenda-panels" aria-label="Morning agenda">
        <button className="agenda-panel" aria-pressed="false" style={{ "--agenda-photo": `url(${breakfastCity1})` } as CSSProperties}><span className="agenda-number">01</span>{" "}<span className="agenda-dots"></span>{" "}<span className="agenda-time">09:00 AM</span>{" "}<span className="agenda-title">Arrive &amp; Coffee</span>{" "}<span className="agenda-description">Start slowly. Pick up a coffee, settle in, and say your first hello.</span>{" "}<span className="agenda-end">{"Your morning starts here "}<span aria-hidden="true">↗</span></span></button>
        <button className="agenda-panel" aria-pressed="false" style={{ "--agenda-photo": `url(${communityGathering})` } as CSSProperties}><span className="agenda-number">02</span>{" "}<span className="agenda-dots"></span>{" "}<span className="agenda-time">09:15 AM</span>{" "}<span className="agenda-title">Meet Your Table</span>{" "}<span className="agenda-description">Share what you’re building and one question you’re working through.</span>{" "}<span className="agenda-end">{"Your morning starts here "}<span aria-hidden="true">↗</span></span></button>
        <button className="agenda-panel active" aria-pressed="true" style={{ "--agenda-photo": `url(${breakfast})` } as CSSProperties}><span className="agenda-number">03</span>{" "}<span className="agenda-dots"></span>{" "}<span className="agenda-time">09:30 AM</span>{" "}<span className="agenda-title">Breakfast &amp; Ideas</span>{" "}<span className="agenda-description">Enjoy breakfast while exchanging practical experiences with fellow founders.</span>{" "}<span className="agenda-end">{"Your morning starts here "}<span aria-hidden="true">↗</span></span></button>
        <button className="agenda-panel" aria-pressed="false" style={{ "--agenda-photo": `url(${breakfastCity0})` } as CSSProperties}><span className="agenda-number">04</span>{" "}<span className="agenda-dots"></span>{" "}<span className="agenda-time">10:15 AM</span>{" "}<span className="agenda-title">Stay Connected</span>{" "}<span className="agenda-description">Wrap up with a fresh perspective, exchange details, and continue the conversation.</span>{" "}<span className="agenda-end">{"Until 10:30 AM "}<span aria-hidden="true">↗</span></span></button>
      </div>
    </section>
  );
}
