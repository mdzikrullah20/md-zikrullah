'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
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
        post.tags.some((tag) =>
          tag.toLowerCase().includes(searchValue)
        );

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  const featuredPost = BLOG_POSTS.find((post) => post.featured);

  return (
    <main className="min-h-screen bg-white text-black">

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[400px] w-[400px] rounded-full bg-black/[0.025] blur-[120px]" />

        <div className="absolute right-[-10%] top-[30%] h-[400px] w-[400px] rounded-full bg-black/[0.025] blur-[120px]" />
      </div>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-28 lg:px-8">

        <div className="max-w-4xl">

          {/* Badge */}

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.03] px-4 py-2 text-sm font-medium text-gray-700">

            <Sparkles size={15} />

            Technical Blog

          </div>

          {/* Heading */}

        <h1 className="whitespace-nowrap text-5xl font-black tracking-[-0.04em] sm:text-6xl lg:text-8xl">
  Building Learning. <span className="text-yellow-400">Sharing.</span>
</h1>

          {/* Description */}

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-600 md:text-xl">

            Practical articles about software engineering, AI,
            Next.js, React, backend development, databases,
            performance, and modern web development.

          </p>

          {/* Small stats */}

          {/* <div className="mt-8 flex flex-wrap gap-8 text-sm">

            <div>
              <span className="block text-2xl font-bold">
                06
              </span>

              <span className="text-gray-500">
                Topics
              </span>
            </div>

            <div>
              <span className="block text-2xl font-bold">
                Full-Stack
              </span>

              <span className="text-gray-500">
                Focus
              </span>
            </div>

            <div>
              <span className="block text-2xl font-bold">
                2027
              </span>

              <span className="text-gray-500">
                Roadmap
              </span>
            </div>

          </div> */}

        </div>

      </section>

      {/* =====================================================
          FEATURED ARTICLE
      ===================================================== */}

      {featuredPost && (

        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">

          <div className="group relative overflow-hidden rounded-[28px] border border-black/10 bg-purple-950 text-white shadow-2xl">

            {/* Decorative grid */}

            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            <div className="relative grid gap-10 p-8 md:grid-cols-[1.3fr_0.7fr] md:p-12 lg:p-14">

              {/* Content */}

              <div>

                <div className="mb-6 flex flex-wrap items-center gap-3">

                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
                    Featured
                  </span>

                  <span className="text-sm text-gray-400">
                    {featuredPost.category}
                  </span>

                </div>

                <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">

                  {featuredPost.title}

                </h2>

                <p className="mt-6 max-w-2xl text-base leading-7 text-gray-400 md:text-lg">

                  {featuredPost.excerpt}

                </p>

                {/* Tags */}

                <div className="mt-7 flex flex-wrap gap-2">

                  {featuredPost.tags.map((tag) => (

                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs text-gray-300"
                    >
                      #{tag}
                    </span>

                  ))}

                </div>

                {/* Button */}

                <Link
                  type="button"
                  href="articles"
                  className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black transition hover:bg-gray-200"
                >

                  Read Article

                  <ArrowUpRight size={17} />

                </Link>

              </div>

              {/* Visual */}

              <div className="flex min-h-[260px] items-center justify-center">

                <div className="relative flex h-52 w-52 items-center justify-center rounded-[32px] border border-white/10 bg-white/[0.05]">

                  <div className="absolute inset-5 rounded-[24px] border border-white/10" />

                  <featuredPost.icon
                    size={72}
                    strokeWidth={1}
                    className="text-white"
                  />

                  <div className="absolute -right-6 -top-5 rounded-xl border border-white/10 bg-white px-3 py-2 text-xs font-bold text-black shadow-xl">
                    NEXT.JS
                  </div>

                  <div className="absolute -bottom-5 -left-6 rounded-xl border border-white/10 bg-white px-3 py-2 text-xs font-bold text-black shadow-xl">
                    TYPESCRIPT
                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>

      )}

      {/* =====================================================
          BLOG SECTION
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-6 pb-28 lg:px-8">

        {/* Header */}

        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

          <div>

            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">
              Articles
            </p>

            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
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
              className="w-full rounded-xl border border-black/10 bg-white py-3 pl-11 pr-10 text-sm text-black outline-none placeholder:text-gray-400 transition focus:border-black focus:ring-1 focus:ring-black"
            />

            {search && (

              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-black"
              >
                <X size={16} />
              </button>

            )}

          </div>

        </div>

        {/* =====================================================
            CATEGORY FILTERS
        ===================================================== */}

        <div className="mb-10 flex flex-wrap gap-2">

          {CATEGORIES.map((category) => (

            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-black text-white shadow-lg'
                  : 'border border-black/10 bg-white text-gray-600 hover:border-black hover:bg-black hover:text-white'
              }`}
            >

              {category}

            </button>

          ))}

        </div>

        {/* =====================================================
            BLOG GRID
        ===================================================== */}

        {filteredPosts.length > 0 ? (

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {filteredPosts.map((post) => {

              const Icon = post.icon;

              return (

                <article
                  key={post.id}
                  className="group relative overflow-hidden rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black/30 hover:shadow-xl"
                >

                  {/* Top */}

                  <div className="mb-7 flex items-center justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03]">

                      <Icon
                        size={22}
                        className="text-black"
                        strokeWidth={1.5}
                      />

                    </div>

                    <span className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-xs font-medium text-gray-600">

                      {post.category}

                    </span>

                  </div>

                  {/* Title */}

                  <h3 className="text-xl font-bold leading-snug tracking-tight text-black transition group-hover:underline">

                    {post.title}

                  </h3>

                  {/* Description */}

                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-gray-600">

                    {post.excerpt}

                  </p>

                  {/* Tags */}

                  <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1">

                    {post.tags.map((tag) => (

                      <span
                        key={tag}
                        className="text-xs font-medium text-gray-500"
                      >
                        #{tag}
                      </span>

                    ))}

                  </div>

                  {/* Footer */}

                  <div className="mt-7 flex items-center justify-between border-t border-black/10 pt-5">

                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">

                      <span className="flex items-center gap-1.5">

                        <Calendar size={13} />

                        {post.date}

                      </span>

                      <span className="flex items-center gap-1.5">

                        <Clock3 size={13} />

                        {post.readTime}

                      </span>

                    </div>

                    <button
                      type="button"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/10 text-black transition hover:bg-black hover:text-white"
                    >

                      <ArrowUpRight size={17} />

                    </button>

                  </div>

                  {/* Bottom Hover Line */}

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-black transition-all duration-500 group-hover:w-full" />

                </article>

              );

            })}

          </div>

        ) : (

          /* Empty State */

          <div className="rounded-2xl border border-black/10 bg-black/[0.02] py-24 text-center">

            <Search
              className="mx-auto mb-5 text-gray-400"
              size={38}
            />

            <h3 className="text-xl font-bold">
              No articles found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another search term or category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch('');
                setActiveCategory('All');
              }}
              className="mt-6 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Clear Filters
            </button>

          </div>

        )}

      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="mx-auto max-w-5xl px-6 pb-28">

        <div className="rounded-[28px] bg-purple-950 px-8 py-14 text-center text-white shadow-2xl md:px-12">


          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            More technical content is coming.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">

            I&apos;m documenting what I learn while building
            real-world software, experimenting with AI,
            and exploring modern full-stack technologies.

          </p>

          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-gray-200"
          >

            Back to Portfolio

            <ArrowUpRight size={17} />

          </Link>

        </div>

      </section>

    </main>
  );
}