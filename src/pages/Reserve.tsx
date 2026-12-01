import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import breakfast from '@/assets/images/breakfast.jpg';

export default function Reserve() {
  return (
    <>
      <main><div className="registration-layout">
          <div className="registration-main">
            <span className="breadcrumb"><a href="index.html">Home</a>{" / "}<span className="breadcrumb-current">Reserve</span></span>
            <Badge className="eyebrow">Interactive Reservation Preview</Badge>
            <h1>Your place at the table.</h1>
            <p className="registration-lead">Choose your city and ticket option to experience the reservation flow. No payment is taken and seats are illustrative until dates launch.</p>
            <form id="registration-form">
              <fieldset>
                <legend><span>01</span>Select gathering</legend>
                <div className="form-row">
                  <label htmlFor="city">{"City "}<span>*</span>{" "}<select id="city" name="city">
                      <option value="New York">New York</option>
                      <option value="Austin">Austin</option>
                      <option value="San Francisco">San Francisco</option>
                    </select></label>
                  <label htmlFor="ticket">{"Ticket type "}<span>*</span>{" "}<select id="ticket" name="ticket">
                      <option value="single">Single Seat ($29 USD)</option>
                      <option value="pair">Founder Pair ($49 USD)</option>
                      <option value="table">Table of Four ($89 USD)</option>
                    </select></label>
                </div>
              </fieldset>
              <fieldset>
                <legend><span>02</span>Guest details</legend>
                <label htmlFor="full-name">{"Full name "}<span>*</span>{" "}<Input type="text" id="full-name" name="full_name" required placeholder="Alex Morgan" /></label>
                <div className="form-row">
                  <label htmlFor="email">{"Work email "}<span>*</span>{" "}<Input type="email" id="email" name="email" required placeholder="alex@company.com" /></label>
                  <label htmlFor="company">{"Company / Project "}<Input type="text" id="company" name="company" placeholder="Northstar Labs" /></label>
                </div>
              </fieldset>
              <fieldset>
                <legend><span>03</span>Notes &amp; Requirements</legend>
                <label htmlFor="notes">{"Dietary requirements / discussion topics "}<textarea id="notes" name="notes" rows={3} placeholder="Vegetarian, coffee preferences, or questions you would like to explore..."></textarea></label>
              </fieldset>
              <button type="submit" className="registration-submit"><span>Complete reservation preview</span>{" "}<span>↗</span></button>
              <p className="registration-notice">This is an interactive reservation preview. No payment is required and no credit card details are collected.</p>
            </form>
            <div id="registration-review" hidden>
              <div className="review-check">✓</div>
              <h2 id="review-title" tabIndex={-1}>Your reservation preview is ready.</h2>
              <p>Here is a summary of the details you entered. You can edit this selection anytime before official booking opens.</p>
              <dl id="review-details"></dl>
              <button type="button" className="btn" id="edit-registration">Edit my details ✎</button>
              <a href="breakfasts.html" className="review-back">Return to breakfasts directory ↗</a>
            </div>
          </div>
          <aside className="registration-summary">
            <div className="registration-photo"><img src={breakfast} alt="Breakfast gathering table" /></div>
            <div className="summary-content">
              <Badge className="eyebrow">Selection Summary</Badge>
              <h2 id="summary-city">New York Breakfast</h2>
              <p id="summary-venue">The Hoxton, Williamsburg</p>
              <div className="summary-meta">
                <span>Pass option</span>
                <b id="summary-ticket">Single Seat</b>
              </div>
              <div className="summary-meta">
                <span>Guest access</span>
                <b id="summary-guests">1 guest</b>
              </div>
              <div className="summary-total">
                <span>Total (Proposed)</span>
                <strong id="summary-price">$29</strong>
              </div>
              <p className="summary-includes">✓ Fresh breakfast &amp; coffee included<br />✓ Hosted table introductions</p>
              <a href="tickets.html">Compare all ticket tiers ↗</a>
            </div>
          </aside>
        </div></main>
    </>
  );
}
