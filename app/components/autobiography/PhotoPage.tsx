// app/components/autobiography/PhotoPage.tsx
'use client';

import React from 'react';

interface PhotoPageProps {
  images: { src: string; alt: string }[];
  caption: string;
  timeframe: string;
  context: string;
}

export default function PhotoPage({
  images,
  caption,
  timeframe,
  context,
}: PhotoPageProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-2">
      <p className="text-center font-sans text-[10px] uppercase tracking-[0.2em] text-[#8a6834]">
        {timeframe}
      </p>
      <p className="max-w-[90%] text-center font-sans text-[12px] leading-relaxed text-[#3b2f25]">
        {context}
      </p>
      <figure className="mx-auto w-full max-w-[85%] border border-[#8c7a65]/35 bg-[#f2ece0] p-2.5 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          {images.map((image, index) => (
            <div
              key={`${image.src}-${index}`}
              className="overflow-hidden bg-[#e5dccb]"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="aspect-square w-full object-cover sepia-[8%] contrast-[1.02]"
              />
            </div>
          ))}
        </div>
        <figcaption className="mt-2.5 font-sans text-[12px] italic leading-relaxed text-[#4f4237]">
          {caption}
        </figcaption>
      </figure>
    </div>
  );
}