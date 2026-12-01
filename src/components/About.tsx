import breakfast from '@/assets/images/breakfast.jpg';

export default function About() {
  return (
    <section className="table-about" aria-labelledby="table-about-heading" id="breakfast-experience"><div className="table-container"><div className="table-scroll-wrap">
          <div className="table-top">
            <div className="table-badge stage-reveal"><span></span>ABOUT FOUNDER BREAKFAST</div>
            <h2 className="table-heading stage-reveal" id="table-about-heading">{" A shared table where founders connect, "}<span className="table-highlight">exchange ideas,</span>{" and build what’s next. "}</h2>
            <div className="table-stats">
              <article className="table-stat stage-reveal">
                <div className="table-number" aria-label="90 min">
                  <span className="count-value" aria-hidden="true" data-number="90">90</span>
                  <span className="number-suffix">min</span>
                </div>
                <p>A thoughtful morning to step away from your desk and gain a fresh perspective.</p>
              </article>
              <article className="table-stat stage-reveal">
                <div className="table-number" aria-label="3 ">
                  <span className="count-value" aria-hidden="true" data-number="3">3</span>
                  <span className="number-suffix"></span>
                </div>
                <p>Shared moments: introductions, breakfast, and honest founder conversations.</p>
              </article>
              <article className="table-stat stage-reveal">
                <div className="table-number" aria-label="1 ">
                  <span className="count-value" aria-hidden="true" data-number="1">1</span>
                  <span className="number-suffix"></span>
                </div>
                <p>A welcoming table for people navigating the journey of building a business.</p>
              </article>
            </div>
          </div>
          <div className="table-bottom"><div className="table-copy">
              <p className="stage-reveal">Founder Breakfast brings entrepreneurs and independent builders together over a relaxed morning meal.</p>
              <p className="stage-reveal">Share what you’re working on, talk through a challenge, and learn from someone walking a similar path. Come curious, enjoy good company, and leave with a conversation worth continuing.</p>
              <a className="table-link stage-reveal" href="about.html"><span className="table-link-mask"><span className="table-link-text">
                    <span>Learn More</span>
                    <span aria-hidden="true">Learn More</span>
                  </span></span>{" "}<span className="table-arrow" aria-hidden="true">↗</span></a>
            </div></div>
          <div className="table-image"><img src={breakfast} alt="A shared meal bringing people together around one table" loading="lazy" /></div>
        </div></div></section>
  );
}
