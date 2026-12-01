import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import SpeakerModal from '../components/SpeakerModal';
import speaker1 from '@/assets/images/speaker-1.jpg';
import speaker2 from '@/assets/images/speaker-2.jpg';
import speaker3 from '@/assets/images/speaker-3.jpg';
import speaker4 from '@/assets/images/speaker-4.jpg';
import speaker5 from '@/assets/images/speaker-5.jpg';

export default function Speakers() {
  return (
    <>
      <main>
        <header className="route-intro">
          <span className="breadcrumb"><a href="index.html">Home</a>{" / "}<span className="breadcrumb-current">Speakers</span></span>
          <Badge className="eyebrow">Speakers &amp; Conversation Leads</Badge>
          <h1>Experienced voices sharing honest founder stories.</h1>
          <p>No sales pitches or scripted keynotes. Every session is an open discussion around testing hypotheses, building teams, and navigating growth.</p>
        </header>
        <section className="breakfast-speakers speaker-directory" id="speakers" style={{ maxWidth: "1280px", margin: "auto", padding: "0 40px 90px" }}><div className="speaker-directory-grid">
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="0" aria-label="Explore The first customer"><img src={speaker1} alt="Alex Morgan portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>The first customer</h3>
                  <p>Alex Morgan · Northstar Labs</p>
                </div>
                <button className="speaker-open" data-speaker="0" aria-label="Explore The first customer">↗</button>
              </div>
            </article>
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="1" aria-label="Explore Building your team"><img src={speaker2} alt="Jordan Lee portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>Building your team</h3>
                  <p>Jordan Lee · Product Strategist</p>
                </div>
                <button className="speaker-open" data-speaker="1" aria-label="Explore Building your team">↗</button>
              </div>
            </article>
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="2" aria-label="Explore A founder’s journey"><img src={speaker3} alt="Taylor Bennett portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>A founder’s journey</h3>
                  <p>Taylor Bennett · Common Ground</p>
                </div>
                <button className="speaker-open" data-speaker="2" aria-label="Explore A founder’s journey">↗</button>
              </div>
            </article>
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="3" aria-label="Explore Growing thoughtfully"><img src={speaker4} alt="Casey Rivera portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>Growing thoughtfully</h3>
                  <p>Casey Rivera · Community Builder</p>
                </div>
                <button className="speaker-open" data-speaker="3" aria-label="Explore Growing thoughtfully">↗</button>
              </div>
            </article>
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="4" aria-label="Explore Your next chapter"><img src={speaker5} alt="Riley Parker portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>Your next chapter</h3>
                  <p>Riley Parker · Next Chapter</p>
                </div>
                <button className="speaker-open" data-speaker="4" aria-label="Explore Your next chapter">↗</button>
              </div>
            </article>
          </div></section>
        <div className="cta">
          <Badge className="eyebrow">Pull up a chair</Badge>
          <h2>Join the conversation at your city's breakfast.</h2>
          <Button className="btn light" href="reserve.html">Reserve your seat ↗</Button>
        </div>
      </main>
      <SpeakerModal />
    </>
  );
}
