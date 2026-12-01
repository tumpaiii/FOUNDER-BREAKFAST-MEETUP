import { useEffect } from 'react';
import type { ComponentType } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import About from './pages/About';
import Agenda from './pages/Agenda';
import Breakfasts from './pages/Breakfasts';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import Hosts from './pages/Hosts';
import Home from './pages/Home';
import Reserve from './pages/Reserve';
import Speakers from './pages/Speakers';
import Stories from './pages/Stories';
import Tickets from './pages/Tickets';
import Venue from './pages/Venue';
import { navigation } from './interactions/navigation';
import { tableAbout } from './interactions/table-about';
import { speakers } from './interactions/speakers';
import { breakfastCities } from './interactions/breakfast-cities';
import { communityMoment } from './interactions/community-moment';
import { eventSections } from './interactions/event-sections';
import { registration } from './interactions/registration';
import { contact } from './interactions/contact';

const pages: Record<string, { Page: ComponentType; interactions: ((signal: AbortSignal) => void)[] }> = {
  'about.html': { Page: About, interactions: [navigation, tableAbout] },
  'agenda.html': { Page: Agenda, interactions: [navigation, eventSections] },
  'breakfasts.html': { Page: Breakfasts, interactions: [navigation] },
  'contact.html': { Page: Contact, interactions: [navigation, contact] },
  'faq.html': { Page: Faq, interactions: [navigation, eventSections] },
  'hosts.html': { Page: Hosts, interactions: [navigation] },
  'index.html': { Page: Home, interactions: [navigation, tableAbout, speakers, breakfastCities, communityMoment, eventSections] },
  'reserve.html': { Page: Reserve, interactions: [navigation, registration] },
  'speakers.html': { Page: Speakers, interactions: [navigation, speakers] },
  'stories.html': { Page: Stories, interactions: [navigation] },
  'tickets.html': { Page: Tickets, interactions: [navigation] },
  'venue.html': { Page: Venue, interactions: [navigation, eventSections] },
};

export default function App() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const { Page, interactions } = pages[path] ?? pages['index.html'];

  useEffect(() => {
    const controller = new AbortController();
    for (const initialize of interactions) initialize(controller.signal);
    return () => controller.abort();
  }, [interactions]);

  return (
    <>
      <Navbar />
      <Page />
      <Footer />
    </>
  );
}
