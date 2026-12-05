import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Send,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { SnestrixMark } from './SnestrixMark';

export function ContactAndFooter({ prefillNotes = '' }) {
  const [form, setForm] = useState({
    name: '',
    business: '',
    phone: '',
    industry: 'Shop / Retail',
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');

  useEffect(() => {
    if (prefillNotes) {
      setForm((prev) => ({
        ...prev,
        message: prefillNotes,
      }));
    }
  }, [prefillNotes]);

  const formattedInquiry = `Hello Sneha (Snestrix)!\nName: ${form.name || 'Not provided'}\nBusiness: ${
    form.business || 'Not provided'
  }\nPhone/WhatsApp: ${form.phone || 'Not provided'}\nCategory: ${form.industry}\nRequirements:\n${
    form.message || 'Interested in getting a business website.'
  }`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitted(false);
    setSubmissionError('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Website consultation request from ${form.name}`,
          _template: 'table',
          name: form.name,
          business: form.business,
          phone: form.phone,
          category: form.industry,
          requirements: form.message || 'Interested in getting a business website.',
        }),
      });
      const result = await response.json();

      if (!response.ok || (result.success !== true && result.success !== 'true')) {
        throw new Error(result.message || 'The consultation request could not be sent.');
      }

      setSubmitted(true);
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : 'The consultation request could not be sent. Please email us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedInquiry);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="contact" className="py-20 sm:py-24 relative bg-[#F4F8FC] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left: Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-600">
                  Let&apos;s Build Together
                </p>
                <h2 data-reveal="left" style={{ '--reveal-delay': '70ms' }} className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B2246] mt-2">
                  Ready to Take Your Business Online?
                </h2>
                <p data-reveal="left" style={{ '--reveal-delay': '140ms' }} className="text-slate-600 mt-3 leading-relaxed">
                  Message directly on WhatsApp or submit your business details for a free 15-minute consultation and
                  tailored website plan.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-reveal="scale"
                  style={{ '--reveal-delay': '0ms' }}
                  className="contact-card pearl-glass rounded-2xl p-4 flex items-center justify-between gap-4 hover:border-emerald-400 transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="contact-icon p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Fastest Response</p>
                      <p className="text-sm font-bold text-[#0B2246]">Chat on WhatsApp</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600" />
                </a>

                <a
                  href={`tel:${siteConfig.phoneDisplay.replace(/\s+/g, '')}`}
                  data-reveal="scale"
                  style={{ '--reveal-delay': '70ms' }}
                  className="contact-card pearl-glass rounded-2xl p-4 flex items-center justify-between gap-4 hover:border-cyan-400 transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="contact-icon p-2.5 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-700">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Direct Call</p>
                      <p className="text-sm font-bold text-[#0B2246]">{siteConfig.phoneDisplay}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-600" />
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  data-reveal="scale"
                  style={{ '--reveal-delay': '140ms' }}
                  className="contact-card pearl-glass rounded-2xl p-4 flex items-center justify-between gap-4 hover:border-blue-400 transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="contact-icon p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-700">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Email Inquiries</p>
                      <p className="text-sm font-bold text-[#0B2246]">{siteConfig.email}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                </a>

                <div data-reveal="scale" style={{ '--reveal-delay': '210ms' }} className="pearl-glass rounded-2xl p-4 flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-[#0B2246]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Serving Locally &amp; Remotely</p>
                    <p className="text-sm font-bold text-[#0B2246]">
                      {siteConfig.location} · Remote Projects Welcome
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Project Inquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                data-reveal="right"
                className="pearl-glass-highlight rounded-3xl p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#0B2246]">
                    Request a Free Website Consultation
                  </h3>
                  <span className="font-mono-code text-[11px] font-semibold text-cyan-700">
                    Replies within a few hours
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Karthik / Priya"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2246] placeholder-slate-400 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Business / Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.business}
                      onChange={(e) => setForm({ ...form, business: e.target.value })}
                      placeholder="e.g. Sri Lakshmi Precision / Clinic"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2246] placeholder-slate-400 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2246] placeholder-slate-400 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Business Category
                    </label>
                    <select
                      value={form.industry}
                      onChange={(e) => setForm({ ...form, industry: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2246] focus:outline-none focus:border-cyan-500"
                    >
                      <option>Shop / Retail</option>
                      <option>Manufacturing / B2B</option>
                      <option>Clinic / Dental / Healthcare</option>
                      <option>Restaurant / Catering</option>
                      <option>Academy / Training Workshop</option>
                      <option>Custom Software / Web App</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    What do you want your website to do?
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your products, services, or training needs..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2246] placeholder-slate-400 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="action-lift flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#0B2246] via-[#134080] to-cyan-600 hover:brightness-110 shadow-lg cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Sending Request...' : 'Send Consultation Request'}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 py-3 px-4 rounded-xl text-xs font-bold text-[#0B2246] bg-white border border-slate-200 hover:border-cyan-400 cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied Brief' : 'Copy Details'}
                  </button>
                </div>

                {submitted && (
                  <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
                    Request submitted. For the first submission, confirm the FormSubmit activation email sent to{' '}
                    <span className="font-bold">{siteConfig.email}</span> to enable future enquiries.
                  </p>
                )}
                {submissionError && (
                  <p role="alert" className="text-xs text-red-800 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                    {submissionError} You can also email{' '}
                    <a className="font-bold underline" href={`mailto:${siteConfig.email}`}>
                      {siteConfig.email}
                    </a>
                    .
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Navy Brand Footer */}
      <footer className="bg-[#0B2246] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-xl bg-white/10 border border-white/15">
              <SnestrixMark className="w-7 h-7" />
            </div>
            <div>
              <p className="font-display text-base font-bold text-white leading-none">
                {siteConfig.brandName}
              </p>
              <p className="text-[10px] tracking-[0.18em] text-cyan-300 uppercase mt-1">
                {siteConfig.brandTagline} · {siteConfig.location}
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-300 text-center sm:text-right">
            © {new Date().getFullYear()} Snestrix Software &amp; Web Solutions · Built by {siteConfig.founderName}
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Action */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Snestrix on WhatsApp"
        className="action-lift fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs shadow-xl shadow-emerald-700/30 hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </>
  );
}
