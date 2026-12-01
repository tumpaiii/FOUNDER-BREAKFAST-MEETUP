import Badge from '../components/ui/Badge';
import type { CSSProperties } from 'react';
import breakfastCity0 from '@/assets/images/breakfast-city-0.jpg';
import breakfastCity1 from '@/assets/images/breakfast-city-1.jpg';
import breakfast from '@/assets/images/breakfast.jpg';
import communityGathering from '@/assets/images/community-gathering.jpg';

export default function Agenda() {
  return (
    <>
      <main>
        <header className="route-intro">
          <span className="breadcrumb"><a href="index.html">Home</a>{" / "}<a href="breakfasts.html">Plan your visit</a>{" / "}<span className="breadcrumb-current">Morning agenda</span></span>
          <Badge className="eyebrow">Morning Agenda</Badge>
          <h1>A little structure. A lot of possibility.</h1>
          <p>A proposed 9:00–10:30 AM breakfast in each city's local time, leaving you inspired and energized before the rest of your workday begins.</p>
        </header>
        <section className="morning-agenda event-section" id="agenda" style={{ maxWidth: "1280px", margin: "0 auto 80px" }}><div className="agenda-panels" aria-label="Morning agenda">
            <button className="agenda-panel" aria-pressed="false" style={{ "--agenda-photo": `url(${breakfastCity1})` } as CSSProperties}><span className="agenda-number">01</span>{" "}<span className="agenda-dots"></span>{" "}<span className="agenda-time">09:00 AM</span>{" "}<span className="agenda-title">Arrive &amp; Coffee</span>{" "}<span className="agenda-description">Start slowly. Pick up an espresso or drip coffee, settle into the room, and say your first hello.</span>{" "}<span className="agenda-end">{"Your morning starts here "}<span aria-hidden="true">↗</span></span></button>
            <button className="agenda-panel" aria-pressed="false" style={{ "--agenda-photo": `url(${communityGathering})` } as CSSProperties}><span className="agenda-number">02</span>{" "}<span className="agenda-dots"></span>{" "}<span className="agenda-time">09:15 AM</span>{" "}<span className="agenda-title">Meet Your Table</span>{" "}<span className="agenda-description">Quick, informal introductions. Share what you’re building and one question you’re working through.</span>{" "}<span className="agenda-end">{"Your morning starts here "}<span aria-hidden="true">↗</span></span></button>
            <button className="agenda-panel active" aria-pressed="true" style={{ "--agenda-photo": `url(${breakfast})` } as CSSProperties}><span className="agenda-number">03</span>{" "}<span className="agenda-dots"></span>{" "}<span className="agenda-time">09:30 AM</span>{" "}<span className="agenda-title">Breakfast &amp; Ideas</span>{" "}<span className="agenda-description">Enjoy breakfast while exchanging practical experiences and feedback with fellow founders.</span>{" "}<span className="agenda-end">{"Your morning starts here "}<span aria-hidden="true">↗</span></span></button>
            <button className="agenda-panel" aria-pressed="false" style={{ "--agenda-photo": `url(${breakfastCity0})` } as CSSProperties}><span className="agenda-number">04</span>{" "}<span className="agenda-dots"></span>{" "}<span className="agenda-time">10:15 AM</span>{" "}<span className="agenda-title">Stay Connected</span>{" "}<span className="agenda-description">Wrap up with a fresh perspective, exchange contact details, and plan to continue the conversation.</span>{" "}<span className="agenda-end">{"Until 10:30 AM "}<span aria-hidden="true">↗</span></span></button>
          </div></section>
        <div className="route-next">
          <p>{"Next in planning your visit: "}<strong>Tickets &amp; inclusions</strong></p>
          <a href="tickets.html">Explore ticket options ↗</a>
        </div>
      </main>
    </>
  );
}
