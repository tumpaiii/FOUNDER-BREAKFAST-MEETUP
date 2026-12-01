import Hero from '../components/Hero';
import About from '../components/About';
import BreakfastCities from '../components/BreakfastCities';
import Agenda from '../components/Agenda';
import CommunityMoment from '../components/CommunityMoment';
import Speakers from '../components/Speakers';
import Venue from '../components/Venue';
import CTA from '../components/CTA';
import FAQ from '../components/FAQ';
import SpeakerModal from '../components/SpeakerModal';
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <BreakfastCities />
      <Agenda />
      <CommunityMoment />
      <Speakers />
      <Venue />
      <CTA />
      <FAQ />
      <SpeakerModal />
    </>
  );
}
