import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import usaNewYork from '@/assets/images/usa-new-york.jpg';

export default function Venue() {
  return (
    <>
      <main>
        <header className="route-intro">
          <span className="breadcrumb"><a href="index.html">Home</a>{" / "}<a href="breakfasts.html">Plan your visit</a>{" / "}<span className="breadcrumb-current">Venues &amp; directions</span></span>
          <Badge className="eyebrow">Venues &amp; Locations</Badge>
          <h1>Rooted in your city. Good places, even better company.</h1>
          <p>Carefully selected boutique gathering spots in central locations with easy transit access and private morning dining rooms.</p>
        </header>
        <section className="usa-venue event-section" id="venue" style={{ maxWidth: "1280px", margin: "0 auto 80px" }} aria-label="Gathering venues"><div className="venue-showcase-card">
            <div className="venue-backdrop-image" id="venue-backdrop">
              <img src={usaNewYork} alt="New York venue destination" id="venue-backdrop-img" />
              <div className="venue-diagonal-ribbons" aria-hidden="true">
                <span className="ribbon ribbon-1"></span>
                <span className="ribbon ribbon-2"></span>
                <span className="ribbon ribbon-3"></span>
              </div>
              <div className="venue-card-shade"></div>
            </div>
            <div className="venue-center-content">
              <div className="venue-tabs" role="group" aria-label="Choose a venue city">
                <button data-venue="0" aria-pressed="true">New York</button>
                <button data-venue="1" aria-pressed="false">Austin</button>
                <button data-venue="2" aria-pressed="false">San Francisco</button>
              </div>
              <span className="venue-location-chip" id="venue-location">New York, New York, USA</span>
              <h2 className="venue-center-title" id="venue-name">The Hoxton, Williamsburg</h2>
              <p className="venue-center-desc" id="venue-description">A Brooklyn meeting point with the city on your doorstep. A proposed setting for an easy morning of breakfast and founder conversations.</p>
              <address className="venue-center-address" id="venue-address">97 Wythe Avenue, Brooklyn, NY 11249, USA</address>
              <div className="venue-center-actions">
                <Button className="btn venue-main-btn" id="venue-map" href="https://www.google.com/maps/search/?api=1&amp;query=The+Hoxton+Williamsburg+97+Wythe+Avenue+Brooklyn+NY+11249" target="_blank" rel="noopener noreferrer"><span>Open in Google Maps</span>{" "}<span aria-hidden="true">↗</span></Button>
                <a className="venue-sub-btn" id="venue-official" href="https://thehoxton.com/williamsburg/" target="_blank" rel="noopener noreferrer">{" Explore Venue ↗ "}</a>
              </div>
            </div>
          </div></section>
        <div className="route-next">
          <p>{"Next in planning your visit: "}<strong>Morning agenda</strong></p>
          <a href="agenda.html">View the 90-minute agenda ↗</a>
        </div>
      </main>
    </>
  );
}
