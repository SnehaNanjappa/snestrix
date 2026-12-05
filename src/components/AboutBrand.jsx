import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, Zap, Users, Languages, Layers } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Tilt3DCard } from './Tilt3DCard';

const differentiators = [
  {
    icon: Zap,
    accent: 'text-cyan-700 bg-cyan-50 border-cyan-200',
    title: 'Clean Custom Code, Not Slow Templates',
    description:
      'As an active Software Developer, I engineer lightweight, mobile-first websites that load quickly across devices and network conditions.',
  },
  {
    icon: Users,
    accent: 'text-blue-700 bg-blue-50 border-blue-200',
    title: 'Handover Training Included',
    description:
      'Because I am also a Technical Trainer, you never feel lost after launch. I train you or your staff personally to manage updates confidently.',
  },
  {
    icon: ShieldCheck,
    accent: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    title: '100% Ownership & Direct Founder Support',
    description:
      'Your domain, code, and Google Business setup belong to you. Speak directly with the developer building your site — no agency middlemen.',
  },
];

const stackLayers = [
  {
    label: 'Layer 03 · Conversion UI & 3D Polish',
    desc: 'Responsive design, WhatsApp CTA & instant trust',
    color: 'from-cyan-50 to-sky-50 border-cyan-300 text-[#0B2246]',
  },
  {
    label: 'Layer 02 · Fast React & Clean Architecture',
    desc: 'Sub-second loading & scalable components',
    color: 'from-blue-50 to-indigo-50 border-blue-300 text-[#0B2246]',
  },
  {
    label: 'Layer 01 · Search Visibility & Training',
    desc: 'Search-ready setup + 1-on-1 team training',
    color: 'from-emerald-50 to-teal-50 border-emerald-300 text-[#0B2246]',
  },
];

export function AboutBrand() {
  const [expandedLayers, setExpandedLayers] = useState(false);

  return (
    <section id="about" className="py-20 sm:py-24 relative bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p data-reveal="left" className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-600">
            About Snestrix
          </p>
          <h2 data-reveal="left" style={{ '--reveal-delay': '80ms' }} className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B2246] mt-2 leading-tight">
            Built by a Working Developer &amp; Technical Trainer — Focused on Your Goals.
          </h2>
        </div>

        {/* Modern Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Bento Tile 1: Official Brand Logo Card */}
          <Tilt3DCard className="lg:col-span-5 rounded-3xl" intensity={6}>
            <div data-reveal="left" className="h-full pearl-glass rounded-3xl p-6 flex flex-col justify-start gap-1">
              <div className="rounded-2xl bg-white p-2 shadow-inner overflow-hidden border border-slate-200/80 flex items-center justify-center">
                <img
                  src={`${import.meta.env.BASE_URL}assets/snestrix-logo.jpg`}
                  alt="Snestrix — Software & Web Solutions Official Logo"
                  className="w-full max-w-[290px] h-auto object-contain scale-110"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-code uppercase tracking-wider font-semibold text-cyan-700">
                    Official Brand Identity
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                    <Languages className="w-3.5 h-3.5 text-blue-600" />
                    English &amp; தமிழ்
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  <strong className="text-[#0B2246]">Snestrix</strong> helps businesses turn their expertise into fast,
                  high-converting digital experiences.
                </p>

                <div className="pt-1 flex flex-wrap gap-2">
                  {siteConfig.brandHighlights.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-3 h-3 text-cyan-600" />
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Tilt3DCard>

          {/* Bento Tile 2: Differentiators + Interactive 3D Isometric Stack */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="grid gap-4">
              {differentiators.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Tilt3DCard key={item.title} intensity={4} className="rounded-2xl">
                    <div data-reveal="right" style={{ '--reveal-delay': `${index * 80}ms` }} className="pearl-glass rounded-2xl p-5 flex items-start gap-4">
                      <div className={`p-2.5 rounded-xl border shrink-0 ${item.accent}`}>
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

            {/* Interactive 3D Isometric Web Architecture Stack */}
            <div
              data-reveal="up"
              onMouseEnter={() => setExpandedLayers(true)}
              onMouseLeave={() => setExpandedLayers(false)}
              onClick={() => setExpandedLayers((v) => !v)}
              className="pearl-glass-highlight rounded-3xl p-6 cursor-pointer overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <Layers className="w-5 h-5 text-cyan-600" />
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#0B2246]">
                    Every Snestrix Website Includes 3 Engineered Layers
                  </h3>
                </div>
                <span className="font-mono-code text-[11px] font-semibold text-cyan-700">
                  {expandedLayers ? '3D Exploded View' : 'Hover / Tap to Expand 3D'}
                </span>
              </div>

              <div className="perspective-1200 space-y-2.5 py-1">
                {stackLayers.map((layer, index) => (
                  <div
                    key={layer.label}
                    style={{
                      transform: expandedLayers
                        ? `rotateX(12deg) rotateY(-6deg) translateY(${(index - 1) * 4}px) scale(1.01)`
                        : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
                      transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    className={`rounded-xl bg-gradient-to-r ${layer.color} border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 shadow-xs`}
                  >
                    <span className="font-display text-xs sm:text-sm font-bold">{layer.label}</span>
                    <span className="text-xs text-slate-600">{layer.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
