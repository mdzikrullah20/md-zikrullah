'use client';

import { motion } from 'framer-motion';
import { Code2, Globe, Layers3, Zap } from 'lucide-react';

const COLOPHON_ITEMS = [
  {
    title: 'Development',
    description:
      'Next.js, React, TypeScript and modern web development practices.',
    icon: Code2,
  },
  {
    title: 'UI & Styling',
    description:
      'Tailwind CSS, Framer Motion, responsive layouts and minimal visual design.',
    icon: Layers3,
  },
  {
    title: 'Performance',
    description:
      'Optimized rendering, reusable components and fast user experiences.',
    icon: Zap,
  },
  {
    title: 'Deployment',
    description:
      'Built for the modern web with production-ready deployment on Vercel.',
    icon: Globe,
  },
];

export default function SiteColophon() {
  return (
    <section className="relative overflow-hidden border-t border-gray-200 dark:border-slate-800/80 bg-white dark:bg-[#020617] px-6 py-20 text-gray-900 dark:text-white transition-colors duration-300">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#FFAF00]/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-amber-600 dark:text-[#FFAF00]">
            Site Colophon
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Built with{' '}
            <span className="text-amber-600 dark:text-[#FFAF00]">purpose.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-400">
            A modern portfolio designed and developed with a focus on
            performance, clean interfaces, responsive layouts, and meaningful
            digital experiences.
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COLOPHON_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 shadow-sm dark:shadow-lg dark:shadow-black/30 transition-all duration-300 hover:border-amber-500/60 dark:hover:border-[#FFAF00]/60"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100/80 dark:bg-yellow-900/50 text-amber-700 dark:text-[#FFAF00] transition-transform group-hover:scale-105">
                  <Icon size={22} />
                </div>

                <h3 className="mt-5 font-bold text-gray-900 dark:text-white transition-colors group-hover:text-amber-600 dark:group-hover:text-[#FFAF00]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Info */}
        <div className="mt-12 flex flex-col gap-4 border-t border-gray-200 dark:border-slate-800/80 pt-6 text-sm text-gray-500 dark:text-gray-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Designed &amp; developed by{' '}
            <span className="font-semibold text-gray-900 dark:text-[#FFAF00]">
              Md Zikrullah
            </span>
          </p>

          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}