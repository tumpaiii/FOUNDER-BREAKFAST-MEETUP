import Accordion from '../components/ui/Accordion';
import Badge from '../components/ui/Badge';
export default function Faq() {
  return (
    <>
      <main>
        <header className="route-intro">
          <span className="breadcrumb"><a href="index.html">Home</a>{" / "}<a href="breakfasts.html">Plan your visit</a>{" / "}<span className="breadcrumb-current">FAQs</span></span>
          <Badge className="eyebrow">Frequently Asked Questions</Badge>
          <h1>Before you pull up a chair.</h1>
          <p>Everything you need to know about the format, who attends, and what to expect during the morning gathering.</p>
        </header>
        <section className="breakfast-faq event-section" id="faq" style={{ maxWidth: "1280px", margin: "0 auto 80px" }}><div className="faq-pill-list">
            <Accordion index={0} question="Who is Founder Breakfast for?"><p>Founders, independent builders, and people actively exploring a business idea. Come ready to share, listen, and learn from other people’s experiences.</p></Accordion>
            <Accordion index={1} question="Can I come on my own?"><p>Absolutely. Hosted introductions help you settle in and get to know your table. Most attendees come solo and leave with genuine relationships.</p></Accordion>
            <Accordion index={2} question="What does a ticket include?"><p>All ticket options include entrance to the private gathering room, a complete morning breakfast meal, coffee/tea service, and guided founder conversations.</p></Accordion>
            <Accordion index={3} question="Can you accommodate dietary requirements?"><p>Yes. Add your dietary requirements on the reservation form. The venue will confirm vegan, vegetarian, gluten-free, and nut allergy options prior to each breakfast.</p></Accordion>
            <Accordion index={4} question="Where are the breakfasts held?"><p>The proposed gatherings take place in central boutique hotel private dining spaces in New York (Williamsburg), Austin (Downtown), and San Francisco (Financial District).</p></Accordion>
            <Accordion index={5} question="How do reservations and cancellations work?"><p>The current form lets you preview your ticket and city selection without payment. Full refund policies and ticket transfer terms will be published when booking goes live.</p></Accordion>
          </div></section>
        <div className="route-next">
          <p>{"Ready to join? "}<strong>Reserve your preview seat</strong></p>
          <a href="reserve.html">Continue to registration ↗</a>
        </div>
      </main>
    </>
  );
}
