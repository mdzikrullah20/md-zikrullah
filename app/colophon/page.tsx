'use client';

import { Code2, Globe, Layers3, Zap } from 'lucide-react';

export default function SiteColophon() {
  return (
    <section className="border-t border-black/10 bg-white px-6 py-20 text-black">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
            Site Colophon
          </p>

          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            Built with purpose.
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
            A modern portfolio designed and developed with a focus on
            performance, clean interfaces, responsive layouts, and
            meaningful digital experiences.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-black/10 bg-gray-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/30">
            <Code2 size={24} />

            <h3 className="mt-5 font-bold">
              Development
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Next.js, React, TypeScript and modern web development
              practices.
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-gray-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/30">
            <Layers3 size={24} />

            <h3 className="mt-5 font-bold">
              UI & Styling
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Tailwind CSS, responsive layouts and minimal visual
              design.
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-gray-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/30">
            <Zap size={24} />

            <h3 className="mt-5 font-bold">
              Performance
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Optimized rendering, reusable components and fast
              user experiences.
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-gray-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/30">
            <Globe size={24} />

            <h3 className="mt-5 font-bold">
              Deployment
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Built for the modern web with production-ready
              deployment and scalability in mind.
            </p>
          </div>

        </div>

        {/* Bottom Info */}
        <div className="mt-12 flex flex-col gap-4 border-t border-black/10 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Designed & developed by{' '}
            <span className="font-semibold text-black">
              MD Zikrullah
            </span>
          </p>

          <p>
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

      </div>
    </section>
  );
}