// app/components/autobiography/ClosingPage.tsx
'use client';

import React from 'react';
import { BookMetadata } from '@/app/data/autobiographyChapters';

interface ClosingPageProps {
  onCloseBook: () => void;
  metadata: BookMetadata;
}

export default function ClosingPage({ onCloseBook, metadata }: ClosingPageProps) {
  return (
    <div className="flex h-full flex-col justify-between py-2">
      <div className="space-y-4">
        {/* <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#8a6834]">
          Final Page
        </p> */}
        <h2
          style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
          className="text-3xl sm:text-4xl font-normal leading-tight text-[#1c1917]"
        >
          {metadata.closingTitle}
        </h2>
        <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#4f4237]">
          {metadata.closingNote}
        </p>
        <p
          style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
          className="text-lg italic text-[#3b2f25]"
        >
          {metadata.closingPhrase}
        </p>
      </div>

      <div className="border-t border-[#8c7a65]/30 pt-4 flex items-center justify-between font-sans text-xs text-[#6e5f51]">
        <span>{metadata.author}</span>
        <button
          type="button"
          onClick={onCloseBook}
          className="underline underline-offset-4 hover:text-[#1c1917] cursor-pointer"
        >
          Close Book (Esc)
        </button>
      </div>
    </div>
  );
}