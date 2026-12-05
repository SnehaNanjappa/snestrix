import React from 'react';
import {
  Code2,
  GraduationCap,
  LayoutGrid,
  MapPin,
  MessageCircle,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { trainerHighlights } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';

const businessBenefits = [
  {
    icon: MapPin,
    title: 'Be easy to find',
    description: 'Clear business details and a local-search-ready foundation for nearby customers.',
  },
  {
    icon: LayoutGrid,
    title: 'Show what you offer',
    description: 'Present your services, products, prices, and business story in one place.',
  },
  {
    icon: MessageCircle,
    title: 'Make enquiries simple',
    description: 'Give visitors a direct way to ask questions and reach you on WhatsApp.',
  },
  {
    icon: Smartphone,
    title: 'Work beautifully on mobile',
    description: 'Make it easy for customers to browse and contact you from their phones.',
  },
];

export function TrainingAndTech() {
  return (
    <section id="training" className="py-20 sm:py-24 relative bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Developer & Trainer Authority */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p data-reveal="left" className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-600">
                Developer &amp; Technical Trainer
              </p>
              <h2 data-reveal="left" style={{ '--reveal-delay': '70ms' }} className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B2246] mt-2">
                Engineering Discipline Meets Clear Teaching.
              </h2>
              <p data-reveal="left" style={{ '--reveal-delay': '140ms' }} className="text-slate-600 mt-3 leading-relaxed">
                Alongside building business websites through Snestrix, I work actively as a Software Developer and
                Technical Trainer — mentoring students, freshers, and teams on modern web engineering.
              </p>
            </div>

            <div className="space-y-4">
              {trainerHighlights.map((item, idx) => {
                const Icon = idx === 0 ? Code2 : idx === 1 ? GraduationCap : Terminal;
                const badgeColor =
                  idx === 0
                    ? 'bg-cyan-50 border-cyan-200 text-cyan-700'
                    : idx === 1
                    ? 'bg-blue-50 border-blue-200 text-blue-700'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-700';
                return (
                  <Tilt3DCard key={item.title} intensity={4} className="rounded-2xl">
                    <div data-reveal="left" style={{ '--reveal-delay': `${idx * 80}ms` }} className="pearl-glass rounded-2xl p-5 flex items-start gap-4">
                      <div className={`p-2.5 rounded-xl border shrink-0 ${badgeColor}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#0B2246]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Tilt3DCard>
                );
              })}
            </div>
          </div>

          {/* Right: Business-focused website benefits */}
          <div className="lg:col-span-6">
            <div data-reveal="right" className="pearl-glass-highlight rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-600">
                  Made for your business
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B2246] mt-2">
                  A Website That Helps Customers Take the Next Step
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Put your business online with the information customers need and a clear way to contact you.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {businessBenefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div
                      key={benefit.title}
                      data-reveal="scale"
                      style={{ '--reveal-delay': `${index * 70}ms` }}
                      className="benefit-card rounded-2xl bg-white border border-slate-200 p-4"
                    >
                      <div className="benefit-icon inline-flex p-2 rounded-xl bg-cyan-50 border border-cyan-100 text-cyan-700">
                        <Icon className="benefit-icon-glyph w-4 h-4" />
                      </div>
                      <h4 className="font-display text-sm font-bold text-[#0B2246] mt-3">
                        {benefit.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <a
                href="#contact"
                className="action-lift inline-flex items-center justify-center w-full rounded-xl px-4 py-3 text-sm font-bold text-white bg-gradient-to-r from-[#0B2246] to-cyan-700 hover:brightness-110 transition"
              >
                Discuss Your Business Website
              </a>
            </div>

              {/* Training Callout */}
              <div data-reveal="up" className="mt-5 rounded-2xl bg-gradient-to-r from-[#0B2246] to-[#143D7A] p-5 text-white shadow-lg">
                <p className="text-sm font-bold">
                  Looking for a Technical Trainer or College Workshop?
                </p>
                <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">
                  Reach out for hands-on Frontend, React, Full-Stack Web Development bootcamps, or corporate team
                  onboarding sessions.
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 mt-3 text-xs font-bold text-cyan-300 hover:text-cyan-200"
                >
                  Enquire for Training / Workshops →
                </a>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
