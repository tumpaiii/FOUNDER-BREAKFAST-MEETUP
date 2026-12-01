import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
export default function Tickets() {
  return (
    <>
      <main>
        <header className="route-intro">
          <span className="breadcrumb"><a href="index.html">Home</a>{" / "}<a href="breakfasts.html">Plan your visit</a>{" / "}<span className="breadcrumb-current">Tickets</span></span>
          <Badge className="eyebrow">Tickets &amp; Pricing</Badge>
          <h1>A seat for you. A table for possibility.</h1>
          <p>Proposed ticket options in USD. Final prices, menus, and booking confirmation will be announced before official sales launch.</p>
        </header>
        <section className="breakfast-tickets event-section" id="tickets" style={{ maxWidth: "1280px", margin: "0 auto 80px" }}><div className="ticket-grid">
            <Card className="ticket-card">
              <span className="ticket-label">Single Seat</span>
              <div className="ticket-price">$29<span>USD / person</span></div>
              <p>One founder. A whole new table.</p>
              <a href="reserve.html?ticket=single" className="ticket-button">{"Choose Single Seat "}<span aria-hidden="true">↗</span></a>
              <ul>
                <li><span aria-hidden="true">✓</span>Entry for one person</li>
                <li><span aria-hidden="true">✓</span>Full breakfast and artisanal coffee</li>
                <li><span aria-hidden="true">✓</span>Hosted introductions</li>
                <li><span aria-hidden="true">✓</span>Founder conversations &amp; notes</li>
              </ul>
            </Card>
            <Card className="ticket-card ticket-featured">
              <span className="ticket-label">Founder Pair</span>
              <div className="ticket-price">$49<span>USD / 2 guests</span></div>
              <p>Bring someone building alongside you.</p>
              <a href="reserve.html?ticket=pair" className="ticket-button">{"Choose Founder Pair "}<span aria-hidden="true">↗</span></a>
              <ul>
                <li><span aria-hidden="true">✓</span>Entry for two people</li>
                <li><span aria-hidden="true">✓</span>Full breakfast and coffee for both</li>
                <li><span aria-hidden="true">✓</span>Hosted introductions</li>
                <li><span aria-hidden="true">✓</span>The full 90-minute experience</li>
              </ul>
            </Card>
            <Card className="ticket-card">
              <span className="ticket-label">Table of Four</span>
              <div className="ticket-price">$89<span>USD / 4 guests</span></div>
              <p>Make it a morning for your founding team.</p>
              <a href="reserve.html?ticket=table" className="ticket-button">{"Choose Table of Four "}<span aria-hidden="true">↗</span></a>
              <ul>
                <li><span aria-hidden="true">✓</span>Entry for four people</li>
                <li><span aria-hidden="true">✓</span>Breakfast and coffee for all</li>
                <li><span aria-hidden="true">✓</span>A dedicated shared table space</li>
                <li><span aria-hidden="true">✓</span>The full 90-minute experience</li>
              </ul>
            </Card>
          </div></section>
        <div className="route-next">
          <p>{"Have questions before choosing? "}<strong>Frequently Asked Questions</strong></p>
          <a href="faq.html">Read the FAQ ↗</a>
        </div>
      </main>
    </>
  );
}
