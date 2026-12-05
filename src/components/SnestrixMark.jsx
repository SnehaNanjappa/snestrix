import React from 'react';

export function SnestrixMark({ className = 'w-9 h-9' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="snxCyan" x1="12" y1="50" x2="54" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id="snxNavy" x1="14" y1="12" x2="50" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#124A8D" />
          <stop offset="100%" stopColor="#0A2B57" />
        </linearGradient>
      </defs>
      {/* Outer interlocking navy loop */}
      <path
        d="M17 34V22C17 18.8 18.8 16 21.6 14.5L39.5 6.8C42.5 5.5 45.8 7.7 45.8 11V18.5"
        stroke="url(#snxNavy)"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M47 30V42C47 45.2 45.2 48 42.4 49.5L24.5 57.2C21.5 58.5 18.2 56.3 18.2 53V45.5"
        stroke="url(#snxNavy)"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      {/* Cyan S-ribbon */}
      <path
        d="M18 39L18 27C18 24.5 20.8 23.2 22.8 24.6L41.2 37.4C43.2 38.8 46 37.5 46 35V22"
        stroke="url(#snxCyan)"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Top-right arrow */}
      <path d="M39 17L47 12L51 21Z" fill="#22D3EE" />
      {/* Bottom-left arrow */}
      <path d="M25 47L17 52L13 43Z" fill="#06B6D4" />
    </svg>
  );
}
