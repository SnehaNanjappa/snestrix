import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutBrand } from './components/AboutBrand';
import { ServicesSection } from './components/ServicesSection';
import { TrainingAndTech } from './components/TrainingAndTech';
import { PricingAndEstimator } from './components/PricingAndEstimator';
import { ProcessAndFaq } from './components/ProcessAndFaq';
import { ContactAndFooter } from './components/ContactAndFooter';

export function App() {
  const [prefillNotes, setPrefillNotes] = useState('');

  const scrollToContactWithNote = (note) => {
    setPrefillNotes(note);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F8FC] text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <AboutBrand />
        <ServicesSection />
        <TrainingAndTech />
        <PricingAndEstimator
          onSelectPackage={(pkg) =>
            scrollToContactWithNote(
              `Interested in the "${pkg.name}" package (${pkg.priceRange}).`
            )
          }
          onSendEstimate={(summary) => scrollToContactWithNote(summary)}
        />
        <ProcessAndFaq />
        <ContactAndFooter prefillNotes={prefillNotes} />
      </main>
    </div>
  );
}

export default App;
