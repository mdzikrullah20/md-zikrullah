'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { BookMetadata } from '@/app/data/autobiographyChapters';

interface BookCoverProps {
  onOpen: () => void;
  isOpening: boolean;
  metadata: BookMetadata;
}

export default function BookCover({ onOpen, isOpening, metadata }: BookCoverProps) {
  return (
    <div className="flex min-h-[82vh] w-full items-center justify-center px-4 py-12">
      <motion.button
        type="button"
        onClick={onOpen}
        aria-label="Open The Story of My Life hardcover book"
        initial={{ opacity: 0, y: 20 }}
        animate={
          isOpening
            ? {
                rotateY: -105,
                scale: 1.03,
                opacity: 0.9,
                transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
              }
            : {
                opacity: 1,
                y: 0,
                transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
              }
        }
        style={{
          transformStyle: 'preserve-3d',
          transformOrigin: 'left center',
        }}
        className="group relative w-full max-w-[430px] sm:max-w-[460px] aspect-[3/4.2] cursor-pointer text-left focus:outline-none"
      >
        {/* Stacked Page Edge Depth on Right & Bottom */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 bottom-1 -right-2.5 w-2.5 rounded-r-sm border-y border-r border-[#8c7a65]/40 bg-[#f4efe6] shadow-md"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 left-2 right-0 h-2 rounded-b-sm border-b border-x border-[#8c7a65]/40 bg-[#ece5d8]"
        />

        {/* Hardcover Boards: Deep Charcoal & Muted Brown Leatherette with Gold Rule */}
        <div
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 18%, rgba(212, 175, 106, 0.14), transparent 55%), linear-gradient(155deg, #252220 0%, #171514 58%, #2e241e 100%)',
          }}
          className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-md rounded-l-sm border border-[#6e5a3f]/60 p-7 sm:p-10 text-[#f7f3eb] shadow-[0_28px_60px_-15px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_34px_70px_-15px_rgba(0,0,0,0.65)]"
        >
          {/* Hardcover Spine Crease on Left */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-7 border-r border-[#d4af6a]/25 bg-gradient-to-r from-black/55 via-black/20 to-transparent"
          />

          {/* Fine Antique Gold Inner Border */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-5 border border-[#c8a25a]/45"
          />

          {/* Top Edition Label */}
          <div className="relative z-10 pl-4 flex items-center justify-between font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#d4af6a]/85">
            <span>Hardcover Memoir</span>
            <span>Edition I</span>
          </div>

          {/* Center Artwork Frame & Title */}
          <div className="relative z-10 pl-4 my-auto space-y-6">
            <div className="overflow-hidden border border-[#c8a25a]/40 bg-[radial-gradient(ellipse_at_center,#72583c,#241d17)]">
              <img
                src={metadata.coverImageUrl}
                alt={metadata.coverImageAlt}
                className={metadata.coverImageUrl === '/Images/hero-color.webp'
                  ? 'aspect-[4/3] w-full object-contain object-bottom pt-2'
                  : 'aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105'}
              />
            </div>

            <div className="space-y-3">
              <h1
                style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
                className="text-3xl sm:text-3xl font-normal tracking-[0.04em] leading-[1.08] text-[#fbf8f2]"
              >
                {metadata.title}
              </h1>
              <p className="font-sans text-xs sm:text-sm font-light leading-relaxed text-[#dfd5c5]">
                {metadata.subtitle}
              </p>
            </div>
          </div>

          {/* Bottom Author & Open Book Hint */}
          <div className="relative z-10 pl-4 pt-4 border-t border-[#c8a25a]/30 flex items-center justify-between gap-3">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#c8a25a]/80">
                Author
              </p>
              <p
                style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
                className="text-lg sm:text-xl text-[#fbf8f2]"
              >
                {metadata.author}
              </p>
            </div>

            <span className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#e2be79] transition-transform duration-300 group-hover:translate-x-1">
              <BookOpen size={14} strokeWidth={1.5} />
              <span>Open Book</span>
            </span>
          </div>
        </div>
      </motion.button>
    </div>
  );
}
