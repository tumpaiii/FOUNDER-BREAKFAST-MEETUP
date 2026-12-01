import Accordion from './ui/Accordion';
import Badge from './ui/Badge';
import breakfast from '@/assets/images/breakfast.jpg';

export default function FAQ() {
  return (
    <section className="breakfast-faq event-section" id="faq">
      <div className="event-heading">
        <Badge className="eyebrow">Before you pull up a chair</Badge>
        <h2>Frequently<br />Asked Questions</h2>
      </div>
      <div className="faq-pill-list">
        <Accordion index={0} question="Who is Founder Breakfast for?"><p>Founders, independent builders, and people actively exploring a business idea. Come ready to share, listen, and learn from other people’s experiences.</p></Accordion>
        <Accordion index={1} question="Can I come on my own?"><p>Absolutely. Hosted introductions help you settle in and get to know your table. You do not need to arrive with an existing connection.</p></Accordion>
        <Accordion index={2} question="What does a ticket include?"><p>The proposed ticket options include entry, breakfast, coffee, and hosted founder conversations. Final menus and inclusions will be listed before booking opens.</p></Accordion>
        <Accordion index={3} question="Can you accommodate dietary requirements?"><p>Add your dietary requirements on the reservation form. The team will confirm available options with the venue before your booking is finalized.</p></Accordion>
        <Accordion index={4} question="Where are the breakfasts held?"><p>The proposed gatherings are in New York, Austin, and San Francisco. Explore the venue section for suggested locations and map links. Final venues will be confirmed before tickets go on sale.</p></Accordion>
        <Accordion index={5} question="How do reservations and cancellations work?"><p>The current form lets you preview your ticket and city selection. It does not take payment or create a booking. Cancellation and transfer terms will be published when live booking opens.</p></Accordion>
      </div>
    </section>
  );
}
