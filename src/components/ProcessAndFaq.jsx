import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, Rocket } from 'lucide-react';
import { processSteps, faqs } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';

export function ProcessAndFaq() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="process" className="py-20 sm:py-24 relative bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 4-Step Delivery Process */}
        <div data-reveal="left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-600">
                How We Work Together
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B2246] mt-2">
                From Idea to Live Website in 4 Simple Steps.
              </h2>
            </div>

            <div data-reveal="right" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Founding Client Commitment · 30-Day Free Post-Launch Support
            </div>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((item, index) => (
              <Tilt3DCard key={item.step} intensity={5} className="rounded-2xl">
                <div data-reveal="up" style={{ '--reveal-delay': `${index * 80}ms` }} className="process-step-card h-full pearl-glass rounded-2xl p-6 relative">
                  <span className="font-mono-code text-2xl font-extrabold bg-gradient-to-r from-cyan-600 to-[#0B2246] bg-clip-text text-transparent">
                    {item.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0B2246] mt-3">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.description}</p>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>

        {/* Honest Launch Advantage + FAQ */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div data-reveal="left" className="lg:col-span-5 rounded-3xl p-7 space-y-4 bg-gradient-to-br from-[#0B2246] to-[#12376E] text-white shadow-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/20 text-cyan-300 text-xs font-semibold">
              <Rocket className="w-3.5 h-3.5" />
              Why Choose Snestrix Today
            </div>
            <h3 className="font-display text-2xl font-bold leading-snug">
              Founder-Level Attention for Every Project.
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed">
              Instead of handing your project to junior interns, you get direct engineering from an active Software
              Developer &amp; Technical Trainer. Every launch client receives priority customization, transparent
              milestones, and full ownership.
            </p>
            <div className="pt-2 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                <p className="text-cyan-200">Preview First</p>
                <p className="font-bold text-white mt-0.5">Live Demo Before Launch</p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                <p className="text-cyan-200">Handover</p>
                <p className="font-bold text-white mt-0.5">1-on-1 Team Training</p>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div data-reveal="right" className="lg:col-span-7 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-600 mb-2">
              Common Questions
            </p>
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  data-reveal="up"
                  style={{ '--reveal-delay': `${idx * 55}ms` }}
                  className="pearl-glass rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-[#0B2246]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-cyan-600 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-answer-${idx}`}
                    className={`faq-answer ${isOpen ? 'faq-answer-open' : ''}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-200/80 pt-3">
                      {item.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
