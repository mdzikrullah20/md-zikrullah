// app/components/autobiography/ChapterDivider.tsx
'use client';

import React from 'react';
import { BookPartMeta } from '@/app/data/autobiographyChapters';

interface ChapterDividerProps {
  part: BookPartMeta;
}

export default function ChapterDivider({ part }: ChapterDividerProps) {
  return (
    <div className="flex h-full flex-col justify-center border-y border-[#8c7a65]/30 py-8">
      <p className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#8a6834]">
        {part.roman}
      </p>
      <h2
        style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
        className="mt-3 text-3xl sm:text-4xl font-normal tracking-tight text-[#1c1917]"
      >
        {part.title}
      </h2>
      <p className="mt-4 font-sans text-sm leading-relaxed text-[#4f4237]">
        {part.subtitle}
      </p>
      <blockquote
        style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
        className="mt-6 border-l-2 border-[#8a6834] pl-4 text-base sm:text-lg italic leading-relaxed text-[#3b2f25]"
      >
        {part.epigraph}
      </blockquote>
    </div>
  );
}