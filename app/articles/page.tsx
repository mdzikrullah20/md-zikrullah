'use client';

import Link from 'next/link';
import { ArrowLeft, Clock3, Calendar, Github } from 'lucide-react';

export default function MyJourneyPage() {
  return (
    <main className="min-h-screen bg-white text-black">

      {/* Header */}
      <section className="border-b border-black/10">
        <div className="mx-auto max-w-5xl px-6 pb-12 pt-28">

          <Link
            href="/blog"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
          >
            <ArrowLeft size={16} />
            Back to Blog
          </Link>

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              My Story
            </span>

            <span className="text-sm text-gray-500">
              Personal Journey
            </span>
          </div>

          <h1 className="max-w-4xl text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
            My Journey: Learning, Building, Growing
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            A short story about my journey into technology,
            programming, building projects, and continuously learning.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-gray-500">

            <span className="flex items-center gap-2">
              <Calendar size={15} />
              Personal Article
            </span>

            <span className="flex items-center gap-2">
              <Clock3 size={15} />
              3 min read
            </span>

          </div>

        </div>
      </section>

      {/* Article */}
      <article className="mx-auto max-w-3xl px-6 py-14 md:py-20">

        <div className="text-lg leading-8 text-gray-700">

          <p>
            My journey in technology has never been perfectly planned.
            I started with curiosity, slowly learned programming, and
            gradually discovered how much I enjoy building things with code.
          </p>

          <p className="mt-7">
            There have been moments when learning felt difficult and
            progress felt slow. But every challenge taught me something new.
            From writing my first lines of HTML and C to working with
            Python, React, Next.js, databases, and AI, each step has helped
            me understand not just technology, but also patience and
            consistency.
          </p>

          <p className="mt-7">
            Today, I&apos;m focused on becoming a better full-stack developer
            while exploring AI and new technologies. I enjoy turning ideas
            into real projects, experimenting with different tools, and
            learning from the mistakes I make along the way.
          </p>

          <p className="mt-7">
            I know I still have a lot to learn, but that is what makes
            the journey exciting.
          </p>

        </div>

        {/* Quote */}
        <div className="my-12 border-l-4 border-orange-500 bg-black/[0.03] px-6 py-6 md:px-8">

          <p className="text-xl font-bold leading-8 md:text-2xl">
            &quot;I&apos;m not trying to become perfect. I&apos;m trying
            to become better than I was yesterday.&quot;
          </p>

        </div>

        <div className="text-lg leading-8 text-gray-700">

          <p>
            Every project, every bug, and every new technology is another
            opportunity to learn. This is still the beginning of my journey,
            and I&apos;m excited to see where it takes me.
          </p>

        </div>

        {/* Author */}
        <div className="mt-14 flex flex-col gap-5 border-t border-black/10 pt-8 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="font-bold">
              Keep Learning. Keep Building.
            </p>

            <p className="mt-1 text-sm text-gray-500">
              A developer&apos;s journey is always a work in progress.
            </p>
          </div>

          <a
            href="https://github.com/mdzikrullah20"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
          >
            <Github size={17} />
            Explore My Work
          </a>

        </div>

      </article>

    </main>
  );
}