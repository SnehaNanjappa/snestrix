// Centralized configuration for Snestrix Portfolio.
// Update your phone number, email, social handles, and pricing anytime here.

export const siteConfig = {
  brandName: 'snestrix',
  brandTagline: 'SOFTWARE & WEB SOLUTIONS',
  founderName: 'Sneha',
  founderRole: 'Software Developer & Technical Trainer',
  location: 'Hosur, Tamil Nadu',
  brandHighlights: ['Solutions for Your Goals', 'Flexible Online Consultations', 'English & Tamil Support'],
  languages: ['English', 'தமிழ் (Tamil)'],

  whatsappNumber: '917639948684',
  phoneDisplay: '+91 76399 48684',
  email: 'snestrix.tech@gmail.com',
  instagramHandle: '@snestrix.tech',
  instagramUrl: 'https://instagram.com/',
  linkedinUrl: 'https://linkedin.com/',
  githubUrl: 'https://github.com/',

  defaultWhatsappMessage:
    "Hi Sneha! I visited Snestrix's portfolio and would like to discuss a website for my business.",

  heroMetrics: [
    { label: 'Core Role', value: 'Developer & Trainer', accent: 'cyan' },
    { label: 'Client Focus', value: 'Built Around You', accent: 'sky' },
    { label: 'Delivery', value: 'Custom Code + Training', accent: 'emerald' },
  ],
};

export function buildWhatsAppUrl(customMessage) {
  const msg = encodeURIComponent(customMessage || siteConfig.defaultWhatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`;
}
