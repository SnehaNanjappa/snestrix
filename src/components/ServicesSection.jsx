import React from 'react';
import {
  Building2,
  ShoppingBag,
  CalendarCheck,
  Code2,
  MapPin,
  GraduationCap,
  Check,
} from 'lucide-react';
import { services } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';

const iconMap = {
  Building2,
  ShoppingBag,
  CalendarCheck,
  Code2,
  MapPin,
  GraduationCap,
};

const accentStyles = {
  cyan: {
    iconBox: 'bg-cyan-50 border-cyan-200 text-cyan-700',
    spotlight: 'rgba(6, 182, 212, 0.14)',
    check: 'text-cyan-600',
  },
  violet: {
    iconBox: 'bg-indigo-50 border-indigo-200 text-indigo-700',
    spotlight: 'rgba(79, 70, 229, 0.12)',
    check: 'text-indigo-600',
  },
  emerald: {
    iconBox: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    spotlight: 'rgba(16, 185, 129, 0.12)',
    check: 'text-emerald-600',
  },
  amber: {
    iconBox: 'bg-amber-50 border-amber-200 text-amber-700',
    spotlight: 'rgba(245, 158, 11, 0.12)',
    check: 'text-amber-600',
  },
};

export function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-24 relative bg-[#F4F8FC] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p data-reveal="left" className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-600">
            What Snestrix Builds
          </p>
          <h2 data-reveal="left" style={{ '--reveal-delay': '70ms' }} className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B2246] mt-2">
            Web Solutions Built Around Your Business.
          </h2>
          <p data-reveal="left" style={{ '--reveal-delay': '140ms' }} className="text-slate-600 mt-3 leading-relaxed">
            Whether you run a manufacturing company, a clinic, a growing retail brand, or a service business — every
            solution is built for mobile speed and real customer inquiries.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Code2;
            const theme = accentStyles[service.accent] || accentStyles.cyan;
            return (
              <Tilt3DCard
                key={service.id}
                intensity={6}
                spotlightColor={theme.spotlight}
                className="rounded-2xl"
              >
                <article data-reveal="scale" style={{ '--reveal-delay': `${index * 70}ms` }} className="service-card h-full pearl-glass rounded-2xl p-6 flex flex-col justify-between hover:border-cyan-300 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className={`service-icon-shell p-3 rounded-xl border ${theme.iconBox}`}>
                        <Icon className="service-icon-glyph w-6 h-6" />
                      </div>
                      <span className="font-mono-code text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#0B2246] mt-5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-slate-200/80 space-y-2">
                    {service.highlights.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                        <Check className={`w-3.5 h-3.5 shrink-0 ${theme.check}`} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
