import Badge from './ui/Badge';
import breakfastCity0 from '@/assets/images/breakfast-city-0.jpg';
import breakfastCity1 from '@/assets/images/breakfast-city-1.jpg';
import breakfastCity2 from '@/assets/images/breakfast-city-2.jpg';
import breakfast from '@/assets/images/breakfast.jpg';
import communityGathering from '@/assets/images/community-gathering.jpg';

export default function Hero() {
  return (
    <header className="araise-hero">
      <div className="araise-stage">
        <div className="hero-editorial-heading">
          <Badge className="eyebrow">Good mornings, great company</Badge>
          <h1 className="araise-title"><span>FOUNDER</span>{" "}<span>BREAKFAST.</span></h1>
        </div>
        <div className="araise-ribbon" aria-label="Good mornings, great company">
          <figure className="araise-panel panel-1"><img src={breakfastCity1} alt="Fresh coffee to start your morning" /></figure>
          <figure className="araise-panel panel-2"><img src={communityGathering} alt="People connecting and sharing ideas" /></figure>
          <figure className="araise-panel panel-3"><img src={breakfast} alt="Breakfast together around a shared table" fetchPriority="high" /></figure>
          <figure className="araise-panel panel-4"><img src={breakfastCity0} alt="A welcoming café for a founder gathering" /></figure>
          <figure className="araise-panel panel-5"><img src={breakfastCity2} alt="A relaxed place to meet and talk" /></figure>
        </div>
      </div>
      <div className="araise-intro">
        <p>Good mornings. Great company.<br />Pull up a chair for breakfast, honest conversations, and a fresh perspective.</p>
        <a className="araise-reserve" href="reserve.html">{"Reserve your seat "}<span aria-hidden="true">↗</span></a>
      </div>
    </header>
  );
}
