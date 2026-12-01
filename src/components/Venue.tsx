import Button from './ui/Button';
import breakfast from '@/assets/images/breakfast.jpg';
import usaNewYork from '@/assets/images/usa-new-york.jpg';

export default function Venue() {
  return (
    <section className="usa-venue event-section" id="venue" aria-label="Gathering venues"><div className="venue-showcase-card">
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
  );
}
