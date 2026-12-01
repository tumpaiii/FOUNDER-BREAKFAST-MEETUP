import Badge from './ui/Badge';
import Card from './ui/Card';
import breakfast from '@/assets/images/breakfast.jpg';

export default function CTA() {
  return (
    <section className="breakfast-tickets event-section" id="tickets">
      <div className="event-heading">
        <Badge className="eyebrow">Make room for a good morning</Badge>
        <h2>A seat for you.<br />A table for possibility.</h2>
      </div>
      <div className="ticket-grid">
        <Card className="ticket-card">
          <span className="ticket-label">Single Seat</span>
          <div className="ticket-price">$29<span>USD / person</span></div>
          <p>One founder. A whole new table.</p>
          <a href="reserve.html?ticket=single" className="ticket-button">{"Choose Single Seat "}<span aria-hidden="true">↗</span></a>
          <ul>
            <li><span aria-hidden="true">✓</span>Entry for one person</li>
            <li><span aria-hidden="true">✓</span>Breakfast and coffee</li>
            <li><span aria-hidden="true">✓</span>Hosted introductions</li>
            <li><span aria-hidden="true">✓</span>Founder conversations</li>
          </ul>
        </Card>
        <Card className="ticket-card ticket-featured">
          <span className="ticket-label">Founder Pair</span>
          <div className="ticket-price">$49<span>USD / 2 guests</span></div>
          <p>Bring someone building alongside you.</p>
          <a href="reserve.html?ticket=pair" className="ticket-button">{"Choose Founder Pair "}<span aria-hidden="true">↗</span></a>
          <ul>
            <li><span aria-hidden="true">✓</span>Entry for two people</li>
            <li><span aria-hidden="true">✓</span>Breakfast and coffee for both</li>
            <li><span aria-hidden="true">✓</span>Hosted introductions</li>
            <li><span aria-hidden="true">✓</span>The full morning experience</li>
          </ul>
        </Card>
        <Card className="ticket-card">
          <span className="ticket-label">Table of Four</span>
          <div className="ticket-price">$89<span>USD / 4 guests</span></div>
          <p>Make it a morning for your team.</p>
          <a href="reserve.html?ticket=table" className="ticket-button">{"Choose Table of Four "}<span aria-hidden="true">↗</span></a>
          <ul>
            <li><span aria-hidden="true">✓</span>Entry for four people</li>
            <li><span aria-hidden="true">✓</span>Breakfast and coffee for all</li>
            <li><span aria-hidden="true">✓</span>A shared conversation space</li>
            <li><span aria-hidden="true">✓</span>The full morning experience</li>
          </ul>
        </Card>
      </div>
    </section>
  );
}
