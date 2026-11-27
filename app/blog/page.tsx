'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Clock3,
  Search,
  Sparkles,
  Code2,
  BrainCircuit,
  Server,
  Database,
  Globe,
  X,
} from 'lucide-react';

type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  icon: React.ElementType;
  featured?: boolean;
  tags: string[];
};

const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'Building Modern Web Applications with Next.js',
    excerpt:
      'A practical guide to structuring scalable Next.js applications with reusable components, server-side rendering, API routes, and modern UI patterns.',
    category: 'Next.js',
    date: 'Coming Soon',
    readTime: '8 min read',
    icon: Globe,
    featured: true,
    tags: ['Next.js', 'React', 'TypeScript'],
  },
  {
    id: 2,
    title: 'Understanding React Server Components',
    excerpt:
      'Learn how Server Components work, when to use Client Components, and how modern React applications can use different rendering strategies.',
    category: 'React',
    date: 'Coming Soon',
    readTime: '7 min read',
    icon: Code2,
    tags: ['React', 'RSC', 'Next.js'],
  },
  {
    id: 3,
    title: 'Building AI Features into Web Applications',
    excerpt:
      'Explore the architecture behind integrating AI capabilities into web applications using APIs, structured responses, prompts, and backend services.',
    category: 'AI',
    date: 'Coming Soon',
    readTime: '10 min read',
    icon: BrainCircuit,
    tags: ['AI', 'Python', 'APIs'],
  },
  {
    id: 4,
    title: 'REST APIs: From Development to Production',
    excerpt:
      'Understand the core concepts behind REST APIs and how to design maintainable endpoints for modern full-stack applications.',
    category: 'Backend',
    date: 'Coming Soon',
    readTime: '9 min read',
    icon: Server,
    tags: ['Node.js', 'REST API', 'Backend'],
  },
  {
    id: 5,
    title: 'MySQL Database Design for Full-Stack Applications',
    excerpt:
      'Learn practical database design concepts including relationships, normalization, indexes, queries, and application integration.',
    category: 'Database',
    date: 'Coming Soon',
    readTime: '8 min read',
    icon: Database,
    tags: ['MySQL', 'Database', 'SQL'],
  },
  {
    id: 6,
    title: 'Improving Web Performance in Next.js',
    excerpt:
      'A practical look at image optimization, code splitting, caching, rendering strategies, and techniques for faster websites.',
    category: 'Performance',
    date: 'Coming Soon',
    readTime: '11 min read',
    icon: Sparkles,
    tags: ['Performance', 'Next.js', 'Web'],
  },
];

const CATEGORIES = [
  'All',
  'Next.js',
  'React',
  'AI',
  'Backend',
  'Database',
  'Performance',
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const categoryMatch =
        activeCategory === 'All' || post.category === activeCategory;

      const searchValue = search.toLowerCase().trim();

      const searchMatch =
        !searchValue ||
        post.title.toLowerCase().includes(searchValue) ||
        post.excerpt.toLowerCase().includes(searchValue) ||
        post.category.toLowerCase().includes(searchValue) ||
        post.tags.some((tag) => tag.toLowerCase().includes(searchValue));

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  const featuredPost = BLOG_POSTS.find((post) => post.featured);

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 dark:bg-[#020617] text-gray-900 dark:text-white transition-colors duration-300">
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#FFAF00]/10 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-28 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
       

          <h1 className="text-3xl sm:text-3xl lg:text-5xl font-bold tracking-tight leading-tight text-gray-900 dark:text-white">
            Building. Learning.{' '}
            <span className="text-amber-600 dark:text-[#FFAF00]">Sharing.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-gray-600 dark:text-gray-400">
            Practical articles about software engineering, AI, Next.js, React,
            backend development, databases, performance, and modern web
            development.
          </p>
        </motion.div>
      </section>

      {/* FEATURED ARTICLE */}
      {featuredPost && (
        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <motion.div
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className="group relative overflow-hidden rounded-3xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120]/90 backdrop-blur-md shadow-sm dark:shadow-2xl dark:shadow-black/50 transition-all duration-300 hover:border-amber-500/60 dark:hover:border-[#FFAF00]/60"
>
  {/* Subtle Dark Mode Ambient Glow */}
  <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFAF00]/10 dark:bg-[#FFAF00]/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
  <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-500/5 dark:bg-purple-500/10 blur-3xl" />

  <div className="group relative grid gap-10 overflow-hidden rounded-3xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-8 md:grid-cols-[1.3fr_0.7fr] md:p-12 lg:p-14 items-center shadow-sm dark:shadow-2xl dark:shadow-black/50 transition-all duration-300 hover:border-amber-500/60 dark:hover:border-[#FFAF00]/60">
  {/* Subtle Ambient Glows */}
  <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFAF00]/10 dark:bg-[#FFAF00]/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
  <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-500/5 dark:bg-purple-500/10 blur-3xl" />

  <div className="relative">
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <span className="rounded-full bg-[#FFAF00] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-black shadow-sm">
        Featured
      </span>
      <span className="text-sm font-semibold text-amber-600 dark:text-[#FFAF00]">
        {featuredPost.category}
      </span>
    </div>

    <h2 className="max-w-3xl text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-gray-900 dark:text-white">
      {featuredPost.title}
    </h2>

    <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-gray-600 dark:text-slate-300">
      {featuredPost.excerpt}
    </p>

    <div className="mt-6 flex flex-wrap gap-2">
      {featuredPost.tags.map((tag) => (
        <span
          key={tag}
          className="rounded-lg border border-gray-200 dark:border-slate-700/80 bg-white dark:bg-[#020617]/90 px-3 py-1 text-xs font-medium text-gray-700 dark:text-slate-300 transition-colors group-hover:border-amber-500/40 dark:group-hover:border-[#FFAF00]/40"
        >
          #{tag}
        </span>
      ))}
    </div>

    <Link
      href="/articles"
      className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FFAF00] px-6 py-3 text-sm font-semibold text-black shadow-md shadow-amber-500/20 transition hover:bg-amber-400"
    >
      Read Article
      <ArrowUpRight size={17} />
    </Link>
  </div>

  <div className="relative flex min-h-[220px] items-center justify-center">
    <div className="relative flex h-48 w-48 items-center justify-center rounded-3xl border border-amber-500/30 dark:border-[#FFAF00]/30 bg-white dark:bg-[#020617] shadow-sm dark:shadow-inner">
      <div className="absolute inset-4 rounded-2xl border border-amber-500/20 dark:border-[#FFAF00]/20" />
      <featuredPost.icon
        size={68}
        strokeWidth={1.3}
        className="text-amber-600 dark:text-[#FFAF00]"
      />

      <div className="absolute -right-5 -top-4 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#0F172A] px-3 py-1.5 text-xs font-bold text-gray-900 dark:text-[#FFAF00] shadow-lg">
        NEXT.JS
      </div>

      <div className="absolute -bottom-4 -left-5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#0F172A] px-3 py-1.5 text-xs font-bold text-gray-900 dark:text-white shadow-lg">
        AI
      </div>
    </div>
  </div>
</div>
        </motion.div>
        </section>
      )}

      {/* BLOG SECTION */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#FFAF00]">
              Articles
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl">
              Technical Writing
            </h2>
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-80">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900/60 py-3 pl-11 pr-10 text-sm text-gray-900 dark:text-white outline-none placeholder:text-gray-400 transition focus:border-[#FFAF00]"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-amber-600 dark:hover:text-[#FFAF00] cursor-pointer"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="mb-10 flex flex-wrap gap-2.5">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FFAF00] text-black shadow-sm'
                    : 'bg-gray-200/70 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700 hover:border-[#FFAF00] hover:text-amber-600 dark:hover:text-[#FFAF00]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* BLOG GRID */}
        {filteredPosts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post, index) => {
              const Icon = post.icon;

              return (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 backdrop-blur-sm p-6 shadow-sm transition-all duration-300 hover:border-[#FFAF00]/70 hover:shadow-lg"
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 dark:bg-yellow-900/60 text-amber-700 dark:text-[#FFAF00] transition-transform group-hover:scale-105">
                        <Icon size={22} strokeWidth={1.7} />
                      </div>

                      <span className="rounded-full border border-gray-200 dark:border-gray-700 bg-gray-100/80 dark:bg-gray-800/60 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300">
                        {post.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold leading-snug text-gray-900 dark:text-white transition-colors group-hover:text-amber-600 dark:group-hover:text-[#FFAF00]">
                      {post.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {post.excerpt}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-gray-500 dark:text-gray-400"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-gray-200 dark:border-gray-800 pt-5">
                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={13} />
                        {post.date}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <Clock3 size={13} />
                        {post.readTime}
                      </span>
                    </div>

                    <Link
                      href="/articles"
                      aria-label={`Read ${post.title}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 transition hover:border-[#FFAF00] hover:bg-[#FFAF00] hover:text-black"
                    >
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 py-24 text-center">
            <Search className="mx-auto mb-5 text-gray-400" size={38} />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              No articles found
            </h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Try another search term or category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setActiveCategory('All');
              }}
              className="mt-6 rounded-full bg-[#FFAF00] px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-amber-400 cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-amber-500/30 dark:border-[#FFAF00]/30 bg-white dark:bg-gray-900/60 backdrop-blur-sm px-8 py-14 text-center shadow-sm md:px-12"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl">
            More technical content is{' '}
            <span className="text-amber-600 dark:text-[#FFAF00]">coming.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base text-gray-600 dark:text-gray-400">
            I&apos;m documenting what I learn while building real-world
            software, experimenting with AI, and exploring modern full-stack
            technologies.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FFAF00] px-6 py-3 text-sm font-semibold text-black transition hover:bg-amber-400"
          >
            Back to Portfolio
            <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}