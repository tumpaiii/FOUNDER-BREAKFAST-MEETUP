import founderTableLogo from '@/assets/icons/founder-table-logo.svg';

export default function Navbar() {
  return (
    <>
      <nav className="site-nav" aria-label="Main navigation">
        <a className="brand" href="index.html"><img src={founderTableLogo} alt="Founder Table logo" className="brand-logo" width={42} height={42} />{" "}<span>Founder Table<span className="brand-dot">.</span></span></a>
        <button className="site-menu" aria-expanded="false" aria-label="Open navigation" aria-controls="site-links">☰</button>
        <div className="site-links" id="site-links">
          <a href="about.html">Our story</a>
          <a href="breakfasts.html">Breakfasts</a>
          <a href="speakers.html">Speakers</a>
          <details className="nav-plan">
            <summary>{"Plan your visit "}<span aria-hidden="true">▾</span></summary>
            <div className="nav-dropdown">
              <a href="venue.html">Venues &amp; directions</a>
              <a href="agenda.html">Morning agenda</a>
              <a href="tickets.html">Tickets</a>
              <a href="faq.html">FAQs</a>
            </div>
          </details>
          <a href="reserve.html" className="nav-reserve">Reserve a seat ↗</a>
        </div>
      </nav>
    </>
  );
}
