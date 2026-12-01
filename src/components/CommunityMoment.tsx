import breakfastCity0 from '@/assets/images/breakfast-city-0.jpg';
import breakfastCity1 from '@/assets/images/breakfast-city-1.jpg';
import breakfast from '@/assets/images/breakfast.jpg';
import communityGathering from '@/assets/images/community-gathering.jpg';

export default function CommunityMoment() {
  return (
    <section className="community-moment" id="together" aria-labelledby="together-title"><div className="community-moment-inner">
        <div className="moment-title-wrap"><h2 id="together-title">Where Ideas,<br />Founders, and Breakfast<br />Come Together.</h2></div>
        <div className="moment-photos">
          <figure className="moment-photo moment-one"><img src={breakfast} alt="People sharing a meal around a communal table" loading="lazy" /></figure>
          <figure className="moment-photo moment-two"><img src={breakfastCity1} alt="Coffee shared at the table" loading="lazy" /></figure>
          <figure className="moment-photo moment-three"><img src={breakfastCity0} alt="A welcoming café space" loading="lazy" /></figure>
          <figure className="moment-photo moment-four"><img src={communityGathering} alt="People exchanging ideas at a community gathering" loading="lazy" /></figure>
        </div>
      </div></section>
  );
}
