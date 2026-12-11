// app/components/autobiography/QuotePage.tsx
'use client';

import React from 'react';

interface QuotePageProps {
  quote: string;
  attribution?: string;
  partLabel?: string;
}

export default function QuotePage({
  quote,
  attribution = 'Md Zikrullah',
  partLabel,
}: QuotePageProps) {
  return (
    <div className="flex h-full flex-col justify-center px-2 sm:px-4">
      {partLabel && (
        <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.26em] text-[#8a6834]">
          {partLabel}
        </p>
      )}
      <span
        aria-hidden="true"
        style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
        className="text-5xl leading-none text-[#8a6834]/60"
      >
        “
      </span>
      <blockquote
        style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
        className="mt-1 text-2xl sm:text-3xl italic leading-[1.35] text-[#1c1917]"
      >
        {quote}
      </blockquote>
      <div className="mt-6 h-[1px] w-14 bg-[#8a6834]/50" />
      <p className="mt-3 font-sans text-xs uppercase tracking-[0.2em] text-[#57493c]">
        — {attribution}
      </p>
    </div>
  );
}