import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
export default function Hosts() {
  return (
    <>
      <main>
        <header className="route-intro">
          <span className="breadcrumb"><a href="index.html">Home</a>{" / "}<span className="breadcrumb-current">Meet the hosts</span></span>
          <Badge className="eyebrow">Meet the hosts</Badge>
          <h1>{"Good company starts with "}<em style={{ color: "#b85c3d", fontStyle: "normal" }}>a welcome.</em></h1>
          <p>Hosts guide introductions, ensure conversations stay inclusive and constructive, and make your first morning gathering effortless.</p>
        </header>
        <section className="section" style={{ maxWidth: "1280px", margin: "auto", paddingTop: "0" }}><div className="cards">
            <article className="card">
              <div className="host">Welcome.</div>
              <h3>Your local host</h3>
              <p>City host profiles will be announced alongside each confirmed breakfast in New York, Austin, and San Francisco.</p>
            </article>
            <article className="card">
              <Badge className="eyebrow">What to expect</Badge>
              <h3>Someone to introduce you.</h3>
              <p>Arriving alone? Your host will help you settle in, grab a fresh drink, and connect with fellow founders at your table.</p>
            </article>
            <article className="card">
              <Badge className="eyebrow">At every table</Badge>
              <h3>Room for every voice.</h3>
              <p>A thoughtful conversation leaves space for listening as well as sharing. No dominant pitches, just candid dialogue.</p>
            </article>
          </div></section>
        <div className="cta">
          <Badge className="eyebrow">There's room for your next chapter</Badge>
          <h2>Your next connection<br />starts over breakfast.</h2>
          <Button className="btn light" href="breakfasts.html">Find your breakfast ↗</Button>
        </div>
      </main>
    </>
  );
}
