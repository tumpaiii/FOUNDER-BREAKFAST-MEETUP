import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
export default function Stories() {
  return (
    <>
      <main>
        <header className="route-intro">
          <span className="breadcrumb"><a href="index.html">Home</a>{" / "}<span className="breadcrumb-current">Founder stories</span></span>
          <Badge className="eyebrow">Founder stories</Badge>
          <h1>Behind every business,<br /><em style={{ color: "#b85c3d", fontStyle: "normal" }}>a human story.</em></h1>
          <p>A home for conversations, reflections, and insights from founders who pulled up a chair and shared what they learned.</p>
        </header>
        <section className="section" style={{ maxWidth: "1280px", margin: "auto", paddingTop: "0" }}><div className="cards">
            <article className="card">
              <Badge className="eyebrow">Conversation topic</Badge>
              <h3>The first customer</h3>
              <p>What helped you turn an idea into something someone would pay for? Early validation, listening without defensiveness, and setting pricing.</p>
              <a href="reserve.html">Join this discussion ↗</a>
            </article>
            <article className="card">
              <Badge className="eyebrow">Conversation topic</Badge>
              <h3>The decision to begin</h3>
              <p>What made you take the leap, and what would you tell yourself now? Transitioning from full-time employment to independent ventures.</p>
              <a href="reserve.html">Join this discussion ↗</a>
            </article>
            <article className="card">
              <Badge className="eyebrow">Conversation topic</Badge>
              <h3>A different kind of growth</h3>
              <p>What does building a sustainable business mean to you? Balancing capital efficiency, team happiness, and long-term viability.</p>
              <a href="reserve.html">Join this discussion ↗</a>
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
