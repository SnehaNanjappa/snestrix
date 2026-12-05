import React, { useState, useMemo } from 'react';
import { Check, Sparkles, SlidersHorizontal, Clock, MessageCircle, ArrowRight } from 'lucide-react';
import { packages } from '../data/portfolioData';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { Tilt3DCard } from './Tilt3DCard';

const businessTypes = [
  { id: 'local', label: 'Shop / Service Business', baseDays: 4 },
  { id: 'clinic', label: 'Clinic / Academy', baseDays: 6 },
  { id: 'b2b', label: 'Manufacturing / B2B', baseDays: 7 },
  { id: 'webapp', label: 'Custom Portal / Web App', baseDays: 14 },
];

const featureAddons = [
  { id: 'whatsapp-catalog', label: 'WhatsApp Product / Menu Catalog', extraDays: 2 },
  { id: 'local-seo', label: 'Google Business & Search Setup', extraDays: 1 },
  { id: 'booking', label: 'Appointment / Slot Request Form', extraDays: 2 },
  { id: 'admin-panel', label: 'Custom Admin / Inventory Dashboard', extraDays: 7 },
];

export function PricingAndEstimator({ onSelectPackage, onSendEstimate }) {
  const [selectedBusiness, setSelectedBusiness] = useState('local');
  const [selectedAddons, setSelectedAddons] = useState(['local-seo']);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const biz = businessTypes.find((b) => b.id === selectedBusiness) || businessTypes[0];
    const addons = featureAddons.filter((a) => selectedAddons.includes(a.id));
    const totalDays = biz.baseDays + addons.reduce((acc, a) => acc + a.extraDays, 0);

    let recommendedPkg = 'Starter Presence (₹5,999)';
    if (selectedBusiness === 'webapp' || selectedAddons.includes('admin-panel')) {
      recommendedPkg = 'Custom Web Software (Custom Quote)';
    } else if (
      selectedBusiness === 'b2b' ||
      selectedBusiness === 'clinic' ||
      addons.length >= 2
    ) {
      recommendedPkg = 'Business Growth (₹11,999)';
    }

    return {
      businessLabel: biz.label,
      addonLabels: addons.map((a) => a.label),
      timeline: `${totalDays}–${totalDays + 2} Business Days`,
      recommendedPkg,
    };
  }, [selectedBusiness, selectedAddons]);

  const estimateSummaryText = `Business Type: ${estimate.businessLabel}\nRecommended Tier: ${estimate.recommendedPkg}\nEstimated Timeline: ${estimate.timeline}\nSelected Features: ${
    estimate.addonLabels.length ? estimate.addonLabels.join(', ') : 'Core Website Setup'
  }`;

  return (
    <section id="pricing" className="py-20 sm:py-24 relative bg-[#F4F8FC] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p data-reveal="left" className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-600">
            Transparent Packages
          </p>
          <h2 data-reveal="left" style={{ '--reveal-delay': '80ms' }} className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B2246] mt-2">
            Clear Pricing for Your Business — Zero Hidden Charges.
          </h2>
          <p data-reveal="left" style={{ '--reveal-delay': '150ms' }} className="text-slate-600 mt-3 leading-relaxed">
            Every package includes mobile-first design, WhatsApp integration, and personal handover training.
          </p>
        </div>

        {/* 3 Pricing Tiers with 3D Tilt */}
        <div className="mt-12 grid lg:grid-cols-3 gap-6">
          {packages.map((pkg, index) => (
            <Tilt3DCard
              key={pkg.id}
              intensity={pkg.popular ? 7 : 5}
              spotlightColor={pkg.popular ? 'rgba(34, 211, 238, 0.18)' : 'rgba(6, 182, 212, 0.12)'}
              className="rounded-3xl"
            >
              <article
                data-reveal="scale"
                style={{ '--reveal-delay': `${index * 90}ms` }}
                className={`h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                  pkg.popular
                    ? 'bg-gradient-to-b from-[#0B2246] to-[#081732] text-white border-2 border-cyan-400 shadow-2xl shadow-blue-950/25 relative'
                    : 'pearl-glass text-[#0B2246]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-semibold ${pkg.popular ? 'text-cyan-300' : 'text-cyan-700'}`}>
                      {pkg.badge}
                    </span>
                    {pkg.popular && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-400 text-[#0B2246] text-[11px] font-bold">
                        <Sparkles className="w-3 h-3" />
                        Recommended
                      </span>
                    )}
                  </div>

                  <h3 className={`font-display text-2xl font-bold mt-3 ${pkg.popular ? 'text-white' : 'text-[#0B2246]'}`}>
                    {pkg.name}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-2.5">
                    <span className={`font-display text-3xl sm:text-4xl font-extrabold ${pkg.popular ? 'text-white' : 'text-[#0B2246]'}`}>
                      {pkg.priceRange}
                    </span>
                    <span className={`text-xs ${pkg.popular ? 'text-slate-300' : 'text-slate-500'}`}>
                      {pkg.priceNote}
                    </span>
                  </div>
                  <p className={`mt-2 inline-flex items-center gap-1.5 text-xs font-semibold ${pkg.popular ? 'text-emerald-300' : 'text-emerald-700'}`}>
                    <Clock className="w-3.5 h-3.5" />
                    {pkg.timeline}
                  </p>

                  <p className={`text-sm mt-4 leading-relaxed ${pkg.popular ? 'text-slate-200' : 'text-slate-600'}`}>
                    {pkg.description}
                  </p>

                  <ul className={`mt-6 pt-5 border-t space-y-3 ${pkg.popular ? 'border-white/15' : 'border-slate-200'}`}>
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-sm ${pkg.popular ? 'text-slate-100' : 'text-slate-700'}`}
                      >
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.popular ? 'text-cyan-300' : 'text-cyan-600'}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`action-lift mt-8 w-full py-3 px-4 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-cyan-400 to-sky-400 text-[#0B2246] hover:brightness-110 shadow-lg'
                      : 'bg-[#0B2246] text-white hover:bg-cyan-700'
                  }`}
                >
                  Choose {pkg.name}
                </button>
              </article>
            </Tilt3DCard>
          ))}
        </div>

        {/* Interactive Scope & Timeline Estimator */}
        <div data-reveal="up" className="mt-14 pearl-glass-highlight rounded-3xl p-6 sm:p-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-100 border border-cyan-200 text-cyan-700">
                  <SlidersHorizontal className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B2246]">
                    Interactive Project Scope Estimator
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Pick your business type and needed features for an instant timeline &amp; tier recommendation.
                  </p>
                </div>
              </div>

              {/* Business Type Selector */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  1. Your Business Category
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {businessTypes.map((biz) => {
                    const active = selectedBusiness === biz.id;
                    return (
                      <button
                        type="button"
                        key={biz.id}
                        onClick={() => setSelectedBusiness(biz.id)}
                        className={`px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0B2246] border-[#0B2246] text-white shadow-md'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-400'
                        }`}
                      >
                        {biz.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Feature Addons */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  2. Features You Want Included
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {featureAddons.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        type="button"
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold border flex items-center justify-between gap-2 transition-all cursor-pointer ${
                          active
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-400'
                        }`}
                      >
                        <span>{addon.label}</span>
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center border ${
                            active
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'border-slate-300'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Estimator Output Card */}
            <div data-reveal="right" className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 space-y-5 shadow-lg">
              <div>
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-cyan-700">
                  Instant Recommendation
                </span>
                <p className="font-display text-2xl font-extrabold text-[#0B2246] mt-1.5">
                  {estimate.recommendedPkg}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                  <p className="text-[11px] text-emerald-700 font-medium">Estimated Launch</p>
                  <p className="text-sm font-bold text-emerald-900 mt-1">{estimate.timeline}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-cyan-50 border border-cyan-200">
                  <p className="text-[11px] text-cyan-700 font-medium">Handover Training</p>
                  <p className="text-sm font-bold text-[#0B2246] mt-1">Included Free</p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={buildWhatsAppUrl(
                    `Hi Sneha! Here is my Snestrix Project Estimate:\n${estimateSummaryText}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-lift w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send This Estimate on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => onSendEstimate(estimateSummaryText)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-[#0B2246] bg-slate-100 border border-slate-200 hover:border-cyan-400 cursor-pointer"
                >
                  Prefill Contact Form Below
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
