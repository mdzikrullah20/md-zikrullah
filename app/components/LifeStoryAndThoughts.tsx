'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

const INSPIRATIONS = [
  {
    index: 'I',
    title: 'Architecture & Spaces',
    caption:
      'Brutalist concrete, sun-drenched courtyards, and the quiet geometry of proportion and shadow.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85',
    aspect: 'aspect-[3/4]',
  },
  {
    index: 'II',
    title: 'Art & Visual Culture',
    caption:
      'Sculptural forms, monochrome printmaking, and gallery rooms that invite stillness.',
    image:
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1000&q=85',
    aspect: 'aspect-[4/5]',
  },
  {
    index: 'III',
    title: 'Fashion & Aesthetics',
    caption:
      'Tailored silhouettes, raw linen textures, and restrained tonal palettes that age with grace.',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85',
    aspect: 'aspect-[3/4]',
  },
  {
    index: 'IV',
    title: 'Everyday Details',
    caption:
      'Morning light across ceramic stoneware, embossed paper grain, and unhurried rituals.',
    image:
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=85',
    aspect: 'aspect-[4/5]',
  },
];

const LIFE_FRAMES = [
  {
    id: 'frame-1',
    category: 'Travel & Exploration',
    caption: 'Late afternoon colonnades and quiet limestone streets.',
    date: 'Autumn 2026',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
    gridClass: 'md:col-span-7',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'frame-2',
    category: 'Favourite Cafés',
    caption: 'Single-origin pour-over and a leather-bound sketchbook.',
    date: 'Sunday Morning',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85',
    gridClass: 'md:col-span-5 md:mt-20',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'frame-3',
    category: 'Nature & Architecture',
    caption: 'Where brutalist lines meet wild coastal wind and mist.',
    date: 'Field Notes',
    image:
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=85',
    gridClass: 'md:col-span-4',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'frame-4',
    category: 'Everyday Moments',
    caption: 'Golden hour shadows resting across warm plaster walls.',
    date: '05:40 PM',
    image:
      'https://images.unsplash.com/photo-1507652955-f3dcef5a3be5?auto=format&fit=crop&w=1200&q=85',
    gridClass: 'md:col-span-8 md:mt-14',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'frame-5',
    category: 'Personal Memories',
    caption: '35mm film frames kept from places that slowed time down.',
    date: 'Archive No. 09',
    image:
      'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=1400&q=85',
    gridClass: 'md:col-span-10 md:col-start-2 mt-4',
    aspectClass: 'aspect-[21/9]',
  },
];

const RITUALS = [
  {
    number: '01',
    title: 'OBSERVE',
    description: 'Collecting ideas and noticing little details.',
    detail:
      'Paying attention to how light falls on a facade, how a book margin breathes, and how people naturally move through physical and digital spaces.',
  },
  {
    number: '02',
    title: 'EXPLORE',
    description: 'Experimenting with creativity and new perspectives.',
    detail:
      'Stepping outside familiar grids—testing tactile typography, analog photography, spatial compositions, and unfamiliar visual languages.',
  },
  {
    number: '03',
    title: 'DISCOVER',
    description: 'Learning, researching and finding inspiration.',
    detail:
      'Tracing the history behind timeless objects, studying editorial print archives, and translating quiet curiosity into thoughtful craft.',
  },
];

const CURRENTLY_INTO = [
  {
    index: '01',
    topic: 'Reading',
    note: 'Essays on architecture, Dieter Rams’ design philosophy, and slow living.',
    preview:
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
  },
  {
    index: '02',
    topic: 'Photography',
    note: '35mm monochrome street studies, natural window light, and architectural geometry.',
    preview:
      'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=800&q=80',
  },
  {
    index: '03',
    topic: 'Music',
    note: 'Ambient piano, minimal jazz instrumentals, and warm vinyl sessions.',
    preview:
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80',
  },
  {
    index: '04',
    topic: 'Travelling',
    note: 'Quiet coastal towns, historic stone stepwells, and independent design bookstores.',
    preview:
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
  },
  {
    index: '05',
    topic: 'Learning new creative skills',
    note: 'Editorial bookbinding, tactile print typography, and motion choreography.',
    preview:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
  },
];

export default function LifeBeyondPixels() {
  const [hoveredInterest, setHoveredInterest] = useState<number>(0);

  return (
    <div
      style={{
        fontFamily: 'var(--font-sans), Inter, Helvetica, Arial, sans-serif',
      }}
      className="min-h-screen bg-[#F5F1EA] text-[#242321] selection:bg-[#49382E] selection:text-[#F5F1EA]"
    >
      {/* =====================================================================
          SECTION 1: HERO — LIFE, BEYOND THE PIXELS
      ===================================================================== */}
      <section className="relative min-h-screen flex flex-col justify-between px-6 sm:px-12 lg:px-20 pt-10 pb-12 border-b border-[#D8CBB9]/70">
        {/* Top Editorial Masthead Metadata */}
        <motion.header
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
          className="flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.24em] text-[#7D7268]"
        >
          <span>Personal Monograph — Vol. 01</span>
          <span className="hidden sm:inline">UI/UX &amp; Graphic Designer</span>
          <span>Journal &amp; Visual Archive</span>
        </motion.header>

        {/* Center Asymmetrical Hero Composition */}
        <div className="my-auto py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-6 space-y-6">
            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.1}
              className="text-xs uppercase tracking-[0.28em] text-[#7D7268]"
            >
              Editorial Chapter
            </motion.p>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.2}
              style={{
                fontFamily:
                  'var(--font-serif), "Cormorant Garamond", "Playfair Display", Georgia, serif',
              }}
              className="text-5xl sm:text-7xl xl:text-[5.5rem] font-normal leading-[0.98] tracking-[-0.02em] text-[#242321]"
            >
              Life,{' '}
              <span className="italic font-light text-[#49382E]">
                Beyond
              </span>{' '}
              the Pixels.
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.32}
              className="max-w-md text-base sm:text-lg font-light leading-relaxed text-[#49382E]/90 pt-2"
            >
              Designer by profession. Curious by nature.
            </motion.p>
          </div>

          {/* Large Cinematic Lifestyle Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.15, delay: 0.25, ease: EDITORIAL_EASE }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden bg-[#D8CBB9]/40">
              <img
                src="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1500&q=85"
                alt="Natural morning light casting shadows across architectural stone and interior space"
                className="aspect-[16/11] w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#7D7268]">
              <span>Fig. 01 — Light, Shadow &amp; Quiet Form</span>
              <span>35mm Study</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0.45}
          className="flex items-center justify-between pt-4"
        >
          <a
            href="#about-beyond"
            className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-[#49382E] transition-opacity hover:opacity-70"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              size={13}
              strokeWidth={1.5}
              className="transition-transform duration-500 group-hover:translate-y-1"
            />
          </a>
          <span className="text-[11px] tracking-[0.2em] uppercase text-[#7D7268]">
            01 / 07
          </span>
        </motion.div>
      </section>

      {/* =====================================================================
          SECTION 2: ABOUT ME — THE PERSON BEHIND THE PIXELS
      ===================================================================== */}
      <section
        id="about-beyond"
        className="px-6 sm:px-12 lg:px-20 py-28 sm:py-36 border-b border-[#D8CBB9]/70"
      >
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Candid Lifestyle Portrait */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden bg-[#D8CBB9]/40">
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85"
                alt="Candid portrait in natural window light"
                className="aspect-[4/5] w-full object-cover grayscale-[18%] contrast-[1.03] transition-transform duration-[1400ms] ease-out hover:scale-[1.03]"
              />
            </div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#7D7268]">
              Portrait — Quiet observation between projects
            </p>
          </motion.div>

          {/* Right Column: Personal Introduction */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            custom={0.15}
            className="lg:col-span-6 lg:col-start-7 space-y-8"
          >
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#7D7268]">
              02 — The Person Behind the Pixels
            </p>

            <h2
              style={{
                fontFamily:
                  'var(--font-serif), "Cormorant Garamond", "Playfair Display", Georgia, serif',
              }}
              className="text-3xl sm:text-5xl font-normal leading-[1.2] text-[#242321]"
            >
              “I&apos;m someone who finds beauty in the details. I love
              observing the world, exploring new perspectives, and finding
              inspiration in the simplest things.{' '}
              <span className="italic text-[#49382E]">
                Design is what I do, but curiosity is what drives me.
              </span>
              ”
            </h2>

            <div className="pt-4 border-t border-[#D8CBB9] flex flex-wrap items-center justify-between gap-4 text-xs tracking-[0.16em] uppercase text-[#7D7268]">
              <span>Aesthetic Philosophy</span>
              <span>Simplicity • Proportion • Stillness</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: THINGS THAT INSPIRE ME
      ===================================================================== */}
      <section className="px-6 sm:px-12 lg:px-20 py-28 sm:py-36 border-b border-[#D8CBB9]/70">
        <div className="mx-auto max-w-7xl">
          {/* Editorial Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="max-w-3xl space-y-4 mb-16 sm:mb-24"
          >
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#7D7268]">
              03 — Things That Inspire Me
            </p>
            <h2
              style={{
                fontFamily:
                  'var(--font-serif), "Cormorant Garamond", "Playfair Display", Georgia, serif',
              }}
              className="text-4xl sm:text-6xl font-normal leading-[1.08] text-[#242321]"
            >
              My eyes collect what my{' '}
              <span className="italic text-[#49382E]">mind creates.</span>
            </h2>
          </motion.div>

          {/* Four-Card Staggered Editorial Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7 items-start">
            {INSPIRATIONS.map((item, idx) => (
              <motion.article
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={idx * 0.1}
                className={`group ${idx % 2 === 1 ? 'lg:mt-14' : ''}`}
              >
                <div className="overflow-hidden bg-[#D8CBB9]/35">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`${item.aspect} w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]`}
                  />
                </div>

                <div className="mt-5 pt-4 border-t border-[#D8CBB9]">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3
                      style={{
                        fontFamily:
                          'var(--font-serif), "Cormorant Garamond", "Playfair Display", Georgia, serif',
                      }}
                      className="text-2xl font-normal text-[#242321] transition-colors duration-300 group-hover:text-[#49382E]"
                    >
                      {item.title}
                    </h3>
                    <span className="text-[11px] tracking-[0.2em] uppercase text-[#7D7268]">
                      {item.index}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-light leading-relaxed text-[#49382E]/85">
                    {item.caption}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: LIFE IN FRAMES (ASYMMETRIC LUXURY GALLERY)
      ===================================================================== */}
      <section className="px-6 sm:px-12 lg:px-20 py-28 sm:py-36 bg-[#EFE9DF] border-b border-[#D8CBB9]/70">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-24"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#7D7268]">
                04 — Visual Diary
              </p>
              <h2
                style={{
                  fontFamily:
                    'var(--font-serif), "Cormorant Garamond", "Playfair Display", Georgia, serif',
                }}
                className="mt-3 text-4xl sm:text-6xl font-normal leading-[1.05] text-[#242321]"
              >
                Life in <span className="italic text-[#49382E]">Frames.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm font-light leading-relaxed text-[#49382E]/85">
              Unscripted fragments from travels, quiet corner cafés, stone
              architecture, and ordinary afternoons worth remembering.
            </p>
          </motion.div>

          {/* 12-Column Asymmetrical Magazine Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-14 md:gap-x-10 items-start">
            {LIFE_FRAMES.map((frame, idx) => (
              <motion.figure
                key={frame.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={(idx % 2) * 0.12}
                className={`group ${frame.gridClass}`}
              >
                <div className="overflow-hidden bg-[#D8CBB9]/40">
                  <img
                    src={frame.image}
                    alt={frame.caption}
                    className={`${frame.aspectClass} w-full object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-[1.03]`}
                  />
                </div>
                <figcaption className="mt-3.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D8CBB9]/80 pb-3">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.24em] text-[#7D7268]">
                      {frame.category}
                    </span>
                    <span
                      style={{
                        fontFamily:
                          'var(--font-serif), "Cormorant Garamond", "Playfair Display", Georgia, serif',
                      }}
                      className="text-lg sm:text-xl italic text-[#242321]"
                    >
                      {frame.caption}
                    </span>
                  </div>
                  <span className="text-[11px] tracking-[0.18em] uppercase text-[#7D7268]">
                    {frame.date}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: MY CREATIVE RITUALS
      ===================================================================== */}
      <section className="px-6 sm:px-12 lg:px-20 py-28 sm:py-36 border-b border-[#D8CBB9]/70">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="mb-16 sm:mb-20"
          >
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#7D7268]">
              05 — Rhythm &amp; Process
            </p>
            <h2
              style={{
                fontFamily:
                  'var(--font-serif), "Cormorant Garamond", "Playfair Display", Georgia, serif',
              }}
              className="mt-3 text-4xl sm:text-6xl font-normal text-[#242321]"
            >
              My Creative <span className="italic text-[#49382E]">Rituals.</span>
            </h2>
          </motion.div>

          {/* Three Sharp Architectural Editorial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#D8CBB9]">
            {RITUALS.map((ritual, idx) => (
              <motion.div
                key={ritual.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={idx * 0.12}
                className="group p-8 sm:p-12 border-r border-b border-[#D8CBB9] bg-[#F5F1EA] transition-colors duration-500 hover:bg-[#EFE9DF]"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.26em] text-[#7D7268]">
                  <span>{ritual.number}</span>
                  <span className="h-[1px] w-10 bg-[#D8CBB9] transition-all duration-500 group-hover:w-16 group-hover:bg-[#49382E]" />
                </div>

                <h3
                  style={{
                    fontFamily:
                      'var(--font-serif), "Cormorant Garamond", "Playfair Display", Georgia, serif',
                  }}
                  className="mt-10 text-3xl sm:text-4xl font-normal tracking-[0.06em] text-[#242321]"
                >
                  {ritual.number} — {ritual.title}
                </h3>

                <p className="mt-4 text-base font-normal text-[#49382E]">
                  {ritual.description}
                </p>

                <p className="mt-5 text-sm font-light leading-relaxed text-[#7D7268]">
                  {ritual.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: CURRENTLY INTO
      ===================================================================== */}
      <section className="px-6 sm:px-12 lg:px-20 py-28 sm:py-36 border-b border-[#D8CBB9]/70">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Preview */}
          <div className="lg:col-span-4 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#7D7268]">
              06 — Present Curiosities
            </p>
            <h2
              style={{
                fontFamily:
                  'var(--font-serif), "Cormorant Garamond", "Playfair Display", Georgia, serif',
              }}
              className="text-4xl sm:text-5xl font-normal leading-[1.1] text-[#242321]"
            >
              Currently <span className="italic text-[#49382E]">Into.</span>
            </h2>
            <p className="text-sm font-light leading-relaxed text-[#49382E]/85">
              A quiet index of what holds my attention away from screens and
              design systems.
            </p>

            <div className="hidden lg:block pt-4">
              <div className="overflow-hidden bg-[#D8CBB9]/40">
                <img
                  key={CURRENTLY_INTO[hoveredInterest].preview}
                  src={CURRENTLY_INTO[hoveredInterest].preview}
                  alt={CURRENTLY_INTO[hoveredInterest].topic}
                  className="aspect-[4/3] w-full object-cover transition-opacity duration-700"
                />
              </div>
              <p className="mt-2.5 text-[11px] uppercase tracking-[0.2em] text-[#7D7268]">
                Index {CURRENTLY_INTO[hoveredInterest].index} —{' '}
                {CURRENTLY_INTO[hoveredInterest].topic}
              </p>
            </div>
          </div>

          {/* Right Minimal Editorial Index List */}
          <div className="lg:col-span-8 border-t border-[#D8CBB9]">
            {CURRENTLY_INTO.map((item, idx) => (
              <motion.div
                key={item.topic}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={idx * 0.06}
                onMouseEnter={() => setHoveredInterest(idx)}
                className="group py-7 sm:py-8 border-b border-[#D8CBB9] flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 transition-all duration-500 hover:pl-3 cursor-default"
              >
                <div className="flex items-baseline gap-5">
                  <span className="text-xs tracking-[0.22em] text-[#7D7268]">
                    {item.index}
                  </span>
                  <h3
                    style={{
                      fontFamily:
                        'var(--font-serif), "Cormorant Garamond", "Playfair Display", Georgia, serif',
                    }}
                    className="text-2xl sm:text-4xl font-normal text-[#242321] transition-colors duration-300 group-hover:italic group-hover:text-[#49382E]"
                  >
                    {item.topic}
                  </h3>
                </div>

                <p className="sm:max-w-md text-sm font-light leading-relaxed text-[#7D7268] transition-colors duration-300 group-hover:text-[#242321]">
                  {item.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: LOOKING AHEAD (CINEMATIC CLOSING)
      ===================================================================== */}
      <section className="px-6 sm:px-12 lg:px-20 py-28 sm:py-36 bg-[#242321] text-[#F5F1EA]">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
            className="overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85"
              alt="Open horizon bathed in warm golden twilight"
              className="aspect-[16/8] sm:aspect-[21/8] w-full object-cover opacity-85 transition-transform duration-[1600ms] ease-out hover:scale-[1.02]"
            />
          </motion.div>

          <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeUp}
              className="lg:col-span-7 space-y-4"
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#D8CBB9]/70">
                07 — Looking Ahead
              </p>
              <h2
                style={{
                  fontFamily:
                    'var(--font-serif), "Cormorant Garamond", "Playfair Display", Georgia, serif',
                }}
                className="text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.05] text-[#F5F1EA]"
              >
                Still becoming.{' '}
                <span className="italic text-[#D8CBB9]">Always creating.</span>
              </h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeUp}
              custom={0.15}
              className="lg:col-span-5 space-y-8"
            >
              <p className="text-base sm:text-lg font-light leading-relaxed text-[#D8CBB9]">
                I&apos;m excited about the experiences ahead, the ideas I
                haven&apos;t explored yet, and the stories I haven&apos;t told.
              </p>

              <Link
                href="/get-quote"
                className="group inline-flex items-center gap-3 border-b border-[#D8CBB9] pb-2 text-xs uppercase tracking-[0.26em] text-[#F5F1EA] transition-colors hover:border-[#F5F1EA]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}