import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import breakfastCity0 from '@/assets/images/breakfast-city-0.jpg';
import breakfastCity1 from '@/assets/images/breakfast-city-1.jpg';
import breakfastCity2 from '@/assets/images/breakfast-city-2.jpg';

export default function Breakfasts() {
  return (
    <>
      <main>
        <header className="route-intro">
          <span className="breadcrumb"><a href="index.html">Home</a>{" / "}<span className="breadcrumb-current">Breakfasts</span></span>
          <Badge className="eyebrow">Gathering directory</Badge>
          <h1>Find your morning table across the United States.</h1>
          <p>Each gathering brings independent builders, operators, and entrepreneurs together for an honest morning meal.</p>
        </header>
        <div className="breakfast-directory">
          <article className="breakfast-listing">
            <div className="city-card-photo"><img src={breakfastCity0} alt="Café atmosphere in New York" loading="lazy" /></div>
            <div className="city-card-copy">
              <h3>New York Breakfast</h3>
              <p>Meet fellow founders over fresh coffee, warm breakfast, and candid conversations in Brooklyn.</p>
              <a className="city-details btn" href="reserve.html?city=New%20York">
                <span>Reserve New York seat</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="breakfast-listing">
            <div className="city-card-photo"><img src={breakfastCity1} alt="Café atmosphere in Austin" loading="lazy" /></div>
            <div className="city-card-copy">
              <h3>Austin Breakfast</h3>
              <p>Take a morning away from your desk to share ideas, ask questions, and connect with creative founders along Lady Bird Lake.</p>
              <a className="city-details btn" href="reserve.html?city=Austin">
                <span>Reserve Austin seat</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="breakfast-listing">
            <div className="city-card-photo"><img src={breakfastCity2} alt="Café atmosphere in San Francisco" loading="lazy" /></div>
            <div className="city-card-copy">
              <h3>San Francisco Breakfast</h3>
              <p>Bring your curiosity to a relaxed breakfast with founders navigating software, design, and physical products downtown.</p>
              <a className="city-details btn" href="reserve.html?city=San%20Francisco">
                <span>Reserve SF seat</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
        <section className="visit-path"><div style={{ maxWidth: "1280px", margin: "auto" }}>
            <Badge className="eyebrow">Plan your visit</Badge>
            <h2>Everything you need to know before attending.</h2>
            <div>
              <a href="venue.html"><b>Venues &amp; directions</b>{" "}<span>Explore proposed hotels, neighborhood locations, and Google Maps transit guides.</span></a>
              <a href="agenda.html"><b>Morning agenda</b>{" "}<span>A structured 90-minute schedule from arrival coffee to table discussions.</span></a>
              <a href="tickets.html"><b>Tickets &amp; inclusions</b>{" "}<span>Single seat, founder pair, and table options with full morning meal included.</span></a>
            </div>
          </div></section>
        <div className="cta">
          <Badge className="eyebrow">There's room for your next chapter</Badge>
          <h2>Your next connection<br />starts over breakfast.</h2>
          <Button className="btn light" href="reserve.html">Reserve your seat ↗</Button>
        </div>
      </main>
    </>
  );
}
