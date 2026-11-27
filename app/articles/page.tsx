'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock3, Calendar, Github } from 'lucide-react';

export default function MyJourneyPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 dark:bg-[#020617] text-gray-900 dark:text-white transition-colors duration-300">
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#FFAF00]/10 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      {/* Header */}
      <section className=" dark:border-slate-800/80">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-5xl px-6 pb-12 pt-28 lg:px-8"
        >
          <h1 className="max-w-4xl text-3xl sm:text-5xl md:text-5xl font-bold tracking-tight leading-tight text-gray-900 dark:text-white">
            My Journey:{' '}
            <span className="text-amber-600 dark:text-[#FFAF00]">
              Learning, Building, Growing
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            A short story about my journey into technology, programming,
            building projects, and continuously learning.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-2">
              <Calendar size={15} className="text-amber-600 dark:text-[#FFAF00]" />
              Personal Article
            </span>

            <span className="flex items-center gap-2">
              <Clock3 size={15} className="text-amber-600 dark:text-[#FFAF00]" />
              3 min read
            </span>
          </div>
        </motion.div>
      </section>

      {/* Article */}
      <article className="mx-auto max-w-3xl px-6 py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-base sm:text-lg leading-8 text-gray-700 dark:text-slate-300"
        >
          <p>
            My journey in technology has never been perfectly planned. I
            started with curiosity, slowly learned programming, and gradually
            discovered how much I enjoy building things with code.
          </p>

          <p className="mt-7">
            There have been moments when learning felt difficult and progress
            felt slow. But every challenge taught me something new. From
            writing my first lines of HTML and C to working with Python, React,
            Next.js, databases, and AI, each step has helped me understand not
            just technology, but also patience and consistency.
          </p>

          <p className="mt-7">
            Today, I&apos;m focused on becoming a better full-stack developer
            while exploring AI and new technologies. I enjoy turning ideas into
            real projects, experimenting with different tools, and learning from
            the mistakes I make along the way.
          </p>

          <p className="mt-7">
            I know I still have a lot to learn, but that is what makes the
            journey exciting.
          </p>
        </motion.div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="my-12 rounded-r-2xl border-l-4 border-[#FFAF00] bg-white dark:bg-[#0B1120]/90 border-y border-r border-gray-200/80 dark:border-slate-800 px-6 py-6 md:px-8 shadow-sm"
        >
          <p className="text-xl font-bold leading-8 text-gray-900 dark:text-white md:text-2xl dark:border-slate-800/80">
            &quot;I&apos;m not trying to become perfect. I&apos;m trying to
            become better than I was yesterday.&quot;
          </p>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-base sm:text-lg leading-8 text-gray-700 dark:text-slate-300"
        >
          <p>
            Every project, every bug, and every new technology is another
            opportunity to learn. This is still the beginning of my journey,
            and I&apos;m excited to see where it takes me.
          </p>
        </motion.div>

        {/* Author */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-col gap-5 border-t border-gray-200 dark:border-slate-800 pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="font-bold text-gray-900 dark:text-white">
              Keep Learning. Keep Building.
            </p>

            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              A developer&apos;s journey is always a work in progress.
            </p>
          </div>

          <a
            href="https://github.com/mdzikrullah20"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFAF00] px-6 py-3 text-sm font-semibold text-black shadow-md shadow-amber-500/20 transition hover:bg-amber-400"
          >
            <Github size={17} />
            Explore My Work
          </a>
        </motion.div>
      </article>
    </main>
  );
}