import Card from './ui/Card';
import type { CSSProperties } from 'react';
import breakfastCity0 from '@/assets/images/breakfast-city-0.jpg';
import breakfastCity1 from '@/assets/images/breakfast-city-1.jpg';
import breakfastCity2 from '@/assets/images/breakfast-city-2.jpg';
import breakfast from '@/assets/images/breakfast.jpg';

export default function BreakfastCities() {
  return (
    <section className="breakfast-cities" id="upcoming-breakfasts" aria-labelledby="breakfast-cities-title"><div className="city-pin">
        <div className="city-left">
          <h2 className="city-title" id="breakfast-cities-title">Find Your Next<br />Founder Breakfast<br />Gathering.</h2>
          <div className="city-progress-row">
            <div className="city-progress"><span></span></div>
            <div className="city-index-mask" aria-hidden="true"><div className="city-index-reel">
                <span className="is-active">01</span>
                <span>02</span>
                <span>03</span>
              </div></div>
          </div>
        </div>
        <div className="city-stack">
          <Card className="city-stack-card" id="breakfast-city-0" aria-labelledby="city-title-0" style={{ "--card-index": "0" } as CSSProperties}>
            <div className="city-card-photo">
              <img src={breakfastCity0} alt="Café atmosphere for the New York breakfast concept" loading="lazy" />
              <span className="city-photo-cover"></span>
            </div>
            <div className="city-card-copy">
              <h3 id="city-title-0">New York Breakfast</h3>
              <p>Meet fellow founders over coffee, breakfast, and a conversation about what you’re building.</p>
              <a className="city-details" href="reserve.html?city=New%20York">
                <span>View Details</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Card>
          <Card className="city-stack-card" id="breakfast-city-1" aria-labelledby="city-title-1" style={{ "--card-index": "1" } as CSSProperties}>
            <div className="city-card-photo">
              <img src={breakfastCity1} alt="Café atmosphere for the Austin breakfast concept" loading="lazy" />
              <span className="city-photo-cover"></span>
            </div>
            <div className="city-card-copy">
              <h3 id="city-title-1">Austin Breakfast</h3>
              <p>Take a morning away from your desk to share ideas, ask questions, and connect with independent builders.</p>
              <a className="city-details" href="reserve.html?city=Austin">
                <span>View Details</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Card>
          <Card className="city-stack-card" id="breakfast-city-2" aria-labelledby="city-title-2" style={{ "--card-index": "2" } as CSSProperties}>
            <div className="city-card-photo">
              <img src={breakfastCity2} alt="Café atmosphere for the San Francisco breakfast concept" loading="lazy" />
              <span className="city-photo-cover"></span>
            </div>
            <div className="city-card-copy">
              <h3 id="city-title-2">San Francisco Breakfast</h3>
              <p>Bring your curiosity to a relaxed breakfast with people navigating the journey of building a business.</p>
              <a className="city-details" href="reserve.html?city=San%20Francisco">
                <span>View Details</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Card>
        </div>
      </div></section>
  );
}
