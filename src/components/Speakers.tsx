import breakfast from '@/assets/images/breakfast.jpg';
import speaker1 from '@/assets/images/speaker-1.jpg';
import speaker2 from '@/assets/images/speaker-2.jpg';
import speaker3 from '@/assets/images/speaker-3.jpg';
import speaker4 from '@/assets/images/speaker-4.jpg';
import speaker5 from '@/assets/images/speaker-5.jpg';

export default function Speakers() {
  return (
    <section className="breakfast-speakers" id="speakers" aria-label="Meet the speakers">
      <div className="speaker-intro">
        <div className="speaker-eyebrow"><span></span>MEET THE SPEAKERS</div>
        <div className="speaker-headrow">
          <h2>Meet the<br /><span className="speaker-highlight">speakers.</span></h2>
          <div className="speaker-headright"><p>Fresh perspectives on building a business, shared over breakfast. Our speaker lineup will be announced with each gathering.</p></div>
        </div>
      </div>
      <div className="speaker-marquee" aria-label="Speaker lineup preview"><div className="speaker-track">
          <div className="speaker-group">
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="0" aria-label="Explore The first customer"><img src={speaker1} alt="Speaker Alex Morgan portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>The first customer</h3>
                  <p>Alex Morgan · Northstar Labs</p>
                </div>
                <button className="speaker-open" data-speaker="0" aria-label="Explore The first customer">↗</button>
              </div>
            </article>
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="1" aria-label="Explore Building your team"><img src={speaker2} alt="Speaker Jordan Lee portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>Building your team</h3>
                  <p>Jordan Lee · Product Strategist</p>
                </div>
                <button className="speaker-open" data-speaker="1" aria-label="Explore Building your team">↗</button>
              </div>
            </article>
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="2" aria-label="Explore A founder’s journey"><img src={speaker3} alt="Speaker Taylor Bennett portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>A founder’s journey</h3>
                  <p>Taylor Bennett · Common Ground</p>
                </div>
                <button className="speaker-open" data-speaker="2" aria-label="Explore A founder’s journey">↗</button>
              </div>
            </article>
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="3" aria-label="Explore Growing thoughtfully"><img src={speaker4} alt="Speaker Casey Rivera portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>Growing thoughtfully</h3>
                  <p>Casey Rivera · Community Builder</p>
                </div>
                <button className="speaker-open" data-speaker="3" aria-label="Explore Growing thoughtfully">↗</button>
              </div>
            </article>
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="4" aria-label="Explore Your next chapter"><img src={speaker5} alt="Speaker Riley Parker portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>Your next chapter</h3>
                  <p>Riley Parker · Next Chapter</p>
                </div>
                <button className="speaker-open" data-speaker="4" aria-label="Explore Your next chapter">↗</button>
              </div>
            </article>
          </div>
          <div className="speaker-group" aria-hidden="true">
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="0" aria-label="Explore The first customer" tabIndex={-1}><img src={speaker1} alt="Speaker Alex Morgan portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>The first customer</h3>
                  <p>Alex Morgan · Northstar Labs</p>
                </div>
                <button className="speaker-open" data-speaker="0" aria-label="Explore The first customer" tabIndex={-1}>↗</button>
              </div>
            </article>
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="1" aria-label="Explore Building your team" tabIndex={-1}><img src={speaker2} alt="Speaker Jordan Lee portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>Building your team</h3>
                  <p>Jordan Lee · Product Strategist</p>
                </div>
                <button className="speaker-open" data-speaker="1" aria-label="Explore Building your team" tabIndex={-1}>↗</button>
              </div>
            </article>
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="2" aria-label="Explore A founder’s journey" tabIndex={-1}><img src={speaker3} alt="Speaker Taylor Bennett portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>A founder’s journey</h3>
                  <p>Taylor Bennett · Common Ground</p>
                </div>
                <button className="speaker-open" data-speaker="2" aria-label="Explore A founder’s journey" tabIndex={-1}>↗</button>
              </div>
            </article>
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="3" aria-label="Explore Growing thoughtfully" tabIndex={-1}><img src={speaker4} alt="Speaker Casey Rivera portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>Growing thoughtfully</h3>
                  <p>Casey Rivera · Community Builder</p>
                </div>
                <button className="speaker-open" data-speaker="3" aria-label="Explore Growing thoughtfully" tabIndex={-1}>↗</button>
              </div>
            </article>
            <article className="breakfast-speaker">
              <button className="speaker-portrait" data-speaker="4" aria-label="Explore Your next chapter" tabIndex={-1}><img src={speaker5} alt="Speaker Riley Parker portrait" loading="lazy" />{" "}<span className="speaker-shade"></span>{" "}<span className="speaker-profile">See profile</span></button>
              <div className="speaker-caption">
                <div>
                  <h3>Your next chapter</h3>
                  <p>Riley Parker · Next Chapter</p>
                </div>
                <button className="speaker-open" data-speaker="4" aria-label="Explore Your next chapter" tabIndex={-1}>↗</button>
              </div>
            </article>
          </div>
        </div></div>
      <div className="speaker-all-wrap"><a className="table-link" href="speakers.html"><span className="table-link-mask"><span className="table-link-text">
              <span>See all speakers</span>
              <span aria-hidden="true">See all speakers</span>
            </span></span>{" "}<span className="table-arrow" aria-hidden="true">↗</span></a></div>
    </section>
  );
}
