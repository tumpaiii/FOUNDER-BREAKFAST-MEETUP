import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
export default function Contact() {
  return (
    <>
      <main>
        <header className="route-intro">
          <span className="breadcrumb"><a href="index.html">Home</a>{" / "}<span className="breadcrumb-current">Contact</span></span>
          <Badge className="eyebrow">Say hello</Badge>
          <h1>A conversation starts here.</h1>
          <p>Have a question about attending, partnering, or hosting a gathering in your city? Send us a note below.</p>
        </header>
        <section className="section" style={{ maxWidth: "1280px", margin: "auto", paddingTop: "0" }}><form id="contact-preview">
            <label>{"Your name "}<Input required autoComplete="name" placeholder="Alex Morgan" /></label>
            <label>{"Email address "}<Input type="email" required autoComplete="email" placeholder="alex@company.com" /></label>
            <label>{"Subject / Topic "}<select>
                <option>General question about attending</option>
                <option>Host a breakfast in my city</option>
                <option>Sponsorship &amp; partnership</option>
                <option>Dietary requirements &amp; accessibility</option>
              </select></label>
            <label>{"Your message "}<textarea required rows={5} placeholder="Share your thoughts, suggestions, or questions..."></textarea></label>
            <Button className="btn">Preview message ↗</Button>
            <p id="contact-status" role="status" style={{ fontSize: "14px", color: "#263d33", fontWeight: "500" }}></p>
          </form></section>
      </main>
    </>
  );
}
