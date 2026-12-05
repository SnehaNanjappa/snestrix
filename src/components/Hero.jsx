import React from 'react';
import {
  MessageCircle,
  ArrowRight,
  Code2,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { industriesServed } from '../data/portfolioData';
import { Hero3DCanvas } from './Hero3DCanvas';
import { Tilt3DCard } from './Tilt3DCard';

export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-28 pb-10 sm:pt-36 sm:pb-16 overflow-hidden bg-studio-dots bg-gradient-to-b from-[#EFF6FF] via-[#F4F8FC] to-[#F8FAFC]"
    >
      {/* Soft Daylight Cyan & Sky Glows */}
      <div
        className="hero-glow pointer-events-none absolute -top-32 left-1/5 w-[560px] h-[560px] rounded-full bg-cyan-300/30 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="hero-glow pointer-events-none absolute top-16 right-1/12 w-[480px] h-[480px] rounded-full bg-blue-300/25 blur-[130px]"
        aria-hidden="true"
      />

      {/* 60fps 3D Orbital Canvas */}
      <Hero3DCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-7">
            <div data-reveal="scale" className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-cyan-200 shadow-sm text-xs font-bold tracking-wide text-[#0B2246]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>WEB SOLUTIONS &amp; TECHNICAL TRAINING</span>
            </div>

            <div className="space-y-4">
              <h1 data-reveal className="font-display text-4xl sm:text-5xl lg:text-[3.7rem] font-extrabold tracking-tight leading-[1.06] text-[#0B2246]">
                Future-Ready Websites{' '}
                <span className="hero-gradient-text bg-gradient-to-r from-cyan-600 via-blue-600 to-[#0B2246] bg-clip-text text-transparent">
                  Built for Your
                </span>{' '}
                Business.
              </h1>

              <p data-reveal style={{ '--reveal-delay': '90ms' }} className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Hi, I&apos;m <strong className="text-[#0B2246] font-bold">{siteConfig.founderName}</strong> — an active{' '}
                <span className="text-cyan-700 font-semibold">Software Developer &amp; Technical Trainer</span>{' '}
                leading <strong className="text-[#0B2246] font-bold">Snestrix</strong>. I craft high-speed websites,
                digital catalogs, and custom web apps that help your business stand out online — and train your team to
                run them with confidence.
              </p>
            </div>

            {/* CTAs */}
            <div data-reveal style={{ '--reveal-delay': '160ms' }} className="flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="action-lift inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 shadow-lg shadow-emerald-600/20 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>

              <a
                href="#services"
                className="action-lift inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#0B2246] via-[#133A73] to-cyan-600 hover:brightness-110 shadow-lg shadow-blue-900/20 transition-all"
              >
                <Zap className="w-4 h-4" />
                Explore Solutions
              </a>

              <a
                href="#pricing"
                className="action-lift inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-[#0B2246] bg-white/90 border border-slate-200 hover:border-cyan-400 hover:text-cyan-700 shadow-sm transition-all"
              >
                Estimate Cost
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Credibility Strip */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-2xl">
              {siteConfig.heroMetrics.map((item, index) => (
                <div
                  key={item.label}
                  data-reveal="scale"
                  style={{ '--reveal-delay': `${index * 80}ms` }}
                  className="px-4 py-3 rounded-2xl pearl-glass flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                      {item.label}
                    </p>
                    <p className="text-sm font-bold text-[#0B2246] mt-0.5">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive 3D Tilt Studio Portrait Card */}
          <div data-reveal="right" className="lg:col-span-5 flex justify-center lg:justify-end perspective-1200">
            <Tilt3DCard
              intensity={9}
              spotlightColor="rgba(6, 182, 212, 0.2)"
              autoAnimateOnTouch
              className="w-full max-w-[395px] rounded-3xl"
            >
              <div
                className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-cyan-400/35 via-blue-500/20 to-indigo-400/25 blur-2xl opacity-75"
                aria-hidden="true"
              />

              <div className="relative pearl-glass-highlight rounded-3xl p-4 shadow-2xl shadow-slate-900/12">
                {/* Top IDE Bar */}
                <div className="flex items-center justify-between px-1.5 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="font-mono-code text-[11px] text-[#0B2246] font-semibold bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
                    sneha@snestrix : ~/workspace
                  </span>
                </div>

                {/* Seamless Daylight Studio Portrait Container */}
                <div className="relative rounded-2xl overflow-hidden bg-white aspect-[4/4.5] border border-slate-200/80">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/founder-portrait.jpg`}
                    alt="Sneha — Founder of Snestrix, Software Developer & Technical Trainer"
                    className="w-full h-full object-cover object-top"
                  />

                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B2246] via-[#0B2246]/80 to-transparent" />

                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-display text-lg font-bold text-white leading-tight">
                        {siteConfig.founderName}
                      </p>
                      <p className="text-xs text-cyan-300 font-medium">
                        Founder · Snestrix Web Solutions
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/25 border border-emerald-300/50 text-[11px] font-semibold text-emerald-200 backdrop-blur-md">
                      <Sparkles className="w-3 h-3" />
                      Available
                    </span>
                  </div>
                </div>

                {/* Dual-Role Tiles */}
                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200/90">
                    <div className="p-1.5 rounded-lg bg-cyan-100 text-cyan-700">
                      <Code2 className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-slate-500 leading-none font-medium">Engineering</p>
                      <p className="text-xs font-bold text-[#0B2246] truncate mt-1">
                        Software Developer
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200/90">
                    <div className="p-1.5 rounded-lg bg-blue-100 text-blue-700">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-slate-500 leading-none font-medium">Mentorship</p>
                      <p className="text-xs font-bold text-[#0B2246] truncate mt-1">
                        Technical Trainer
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating 3D Depth Pill */}
              <div className="hidden sm:flex animate-float-3d absolute -left-8 top-24 bg-white/95 border border-cyan-200 px-3.5 py-2 rounded-xl items-center gap-2 shadow-xl z-20">
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
                <span className="text-xs font-bold text-[#0B2246]">
                  English &amp; தமிழ் Support
                </span>
              </div>
            </Tilt3DCard>
          </div>
        </div>

        {/* Fast Infinite Industry Marquee */}
        <div className="mt-14 pt-6 border-t border-slate-200/80 overflow-hidden relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F6FAFE] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F6FAFE] to-transparent z-10" />
          <div className="animate-marquee flex items-center gap-4">
            {[...industriesServed, ...industriesServed].map((industry, idx) => (
              <span
                key={`${industry}-${idx}`}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-slate-200/90 shadow-xs text-xs font-semibold text-slate-700 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600" />
                {industry}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
