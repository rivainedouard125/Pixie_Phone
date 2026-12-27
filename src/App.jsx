import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header.jsx';
import MobileBar from './components/MobileBar.jsx';
import Hero from './components/Hero.jsx';
import DeviceAnchors from './components/DeviceAnchors.jsx';
import QualiRepar from './components/QualiRepar.jsx';
import Prices from './components/Prices.jsx';
import Parts from './components/Parts.jsx';
import Reviews from './components/Reviews.jsx';
import Contact from './components/Contact.jsx';
import Faq from './components/Faq.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">
        <Hero />
        <DeviceAnchors />
        <QualiRepar />
        <Prices />
        <Parts />
        <Reviews />
        <Contact />
        <Faq />
      </main>
      <Footer />
      <MobileBar />
      <Analytics />
    </>
  );
}
