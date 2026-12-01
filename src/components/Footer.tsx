import founderTableLogo from '@/assets/icons/founder-table-logo.svg';

export default function Footer() {
  return (
    <>
      <footer className="breakfast-footer">
        <div className="footer-brand">
          <a href="index.html"><img src={founderTableLogo} alt="Founder Table logo" width={53} height={53} />{" "}<span>Founder Table<span style={{ color: "#b85c3d" }}>.</span></span></a>
          <p>Good mornings. Great company. A shared table for founders building what’s next.</p>
        </div>
        <div className="footer-columns">
          <div>
            <h3>Our Community</h3>
            <a href="about.html">Our story</a>
            <a href="speakers.html">Speakers</a>
            <a href="stories.html">Founder stories</a>
            <a href="hosts.html">Meet the hosts</a>
            <a href="contact.html">Contact</a>
          </div>
          <div>
            <h3>Breakfasts</h3>
            <a href="reserve.html?city=New%20York">New York</a>
            <a href="reserve.html?city=Austin">Austin</a>
            <a href="reserve.html?city=San%20Francisco">San Francisco</a>
            <a href="breakfasts.html">Explore all breakfasts</a>
          </div>
          <div>
            <h3>Plan Your Morning</h3>
            <a href="agenda.html">Morning agenda</a>
            <a href="venue.html">Venues &amp; directions</a>
            <a href="tickets.html">Tickets</a>
            <a href="faq.html">FAQs</a>
          </div>
          <div>
            <h3>Join the Table</h3>
            <p>Bring your curiosity.<br />We’ll make room.</p>
            <a href="reserve.html" className="footer-reserve">Reserve your seat ↗</a>
            <span className="footer-small">Dates and booking details to be announced.</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>New York · Austin · San Francisco<br />United States</p>
          <p>© 2026 Founder Table. All rights reserved.<br />Good mornings. Great company.</p>
          <a href="#" aria-label="Back to the top">Back to top ↑</a>
        </div>
        <div className="footer-wordmark" aria-hidden="true">Founder Table.</div>
      </footer>
    </>
  );
}
