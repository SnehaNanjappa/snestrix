import React, { useEffect, useState } from 'react';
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

  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-reveal]');

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -32px 0px' }
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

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
