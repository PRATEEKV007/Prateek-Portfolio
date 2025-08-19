import React from 'react';
import Hero from './sections/Hero';
import ShowcaseSection from './sections/ShowcaseSection';
import Navbar from './components/Navbar';
import LogoSection from './sections/LogoSection';
import FeatureCards from './sections/FeatureCards';
import ExperienceSection from './sections/ExperienceSection';
import TechStack from './sections/TechStack';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import ShowcaseSection1 from './sections/ShowcaseSection1';

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <ShowcaseSection />
        <ShowcaseSection1 />
        <FeatureCards />
        <ExperienceSection />
        <TechStack />
        <LogoSection />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
