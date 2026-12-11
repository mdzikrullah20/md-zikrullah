// app/components/autobiography/PhotoPage.tsx
'use client';

import React from 'react';

interface PhotoPageProps {
  src: string;
  alt: string;
  caption: string;
  label?: string;
}

export default function PhotoPage({
  src,
  alt,
  caption,
  label = 'Illustrative Plate',
}: PhotoPageProps) {
  return (
    <div className="flex h-full flex-col justify-center">
      <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.24em] text-[#6e5f51]">
        {label}
      </p>
      <figure className="border border-[#8c7a65]/35 bg-[#f2ece0] p-2.5 shadow-sm">
        <div className="overflow-hidden bg-[#e5dccb]">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="aspect-[4/3] sm:aspect-[16/11] w-full object-cover sepia-[8%] contrast-[1.02]"
          />
        </div>
        <figcaption className="mt-2.5 font-sans text-xs italic leading-relaxed text-[#4f4237]">
          {caption}
        </figcaption>
      </figure>
    </div>
  );
}