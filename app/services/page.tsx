'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Gauge,
  Layout,
  MessageCircle,
  Palette,
  ShoppingBag,
} from 'lucide-react';

const WHATSAPP_NUMBER = '918084872966';

interface ServiceCard {
  number: string;
  title: string;
  description: string;
  problemSolved: string;
  tools: string[];
  glow: string;
  iconGradient: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const SERVICES: ServiceCard[] = [
  {
    number: '01',
    title: 'Web Development',
    description:
      'Building modern, responsive, and high-performance websites tailored to your business needs—from company portals and clinics to personal portfolios and landing pages.',
    problemSolved:
      'Turns slow or non-existent online presence into a fast, trustworthy site that brings real inquiries.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    glow: 'from-amber-400/35 via-orange-500/20 to-transparent',
    iconGradient: 'from-amber-400 to-orange-500',
    icon: Code2,
  },
  {
    number: '02',
    title: 'Frontend Development',
    description:
      'Creating interactive, pixel-perfect, and visually appealing interfaces with smooth animations, clean component architecture, and seamless user experiences.',
    problemSolved:
      'Eliminates clunky layouts and rigid pages with responsive UI that feels effortless on mobile and desktop.',
    tools: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    glow: 'from-cyan-400/35 via-blue-500/20 to-transparent',
    iconGradient: 'from-cyan-400 to-blue-500',
    icon: Layout,
  },
  {
    number: '03',
    title: 'E-commerce Development',
    description:
      'Developing online stores with structured product listings, category filters, product detail views, shopping carts, WhatsApp ordering, and admin management.',
    problemSolved:
      'Makes browsing, filtering, and ordering products straightforward for customers while simplifying store updates.',
    tools: ['Next.js', 'React', 'Node.js / PHP', 'MySQL', 'MongoDB'],
    glow: 'from-emerald-400/35 via-teal-500/20 to-transparent',
    iconGradient: 'from-emerald-400 to-teal-500',
    icon: ShoppingBag,
  },
  {
    number: '04',
    title: 'Full-Stack Development & APIs',
    description:
      'Building complete web applications by connecting frontend interfaces with backend logic, REST APIs, authentication systems, and relational or NoSQL databases.',
    problemSolved:
      'Connects your UI with real-time data, secure user flows, automated emails, and third-party services.',
    tools: ['Node.js', 'Express', 'Python / FastAPI', 'CodeIgniter 3', 'MySQL / MongoDB'],
    glow: 'from-purple-400/35 via-pink-500/20 to-transparent',
    iconGradient: 'from-purple-400 to-pink-500',
    icon: Database,
  },
  {
    number: '05',
    title: 'UI/UX & Website Redesign',
    description:
      'Transforming outdated websites into modern, clean, intuitive, and user-friendly experiences with clearer navigation and maintainable code.',
    problemSolved:
      'Fixes high bounce rates and dated visuals with a sharper layout built to convert visitors into clients.',
    tools: ['Figma', 'Tailwind CSS', 'Next.js', 'Responsive Design', 'Framer Motion'],
    glow: 'from-indigo-400/35 via-violet-500/20 to-transparent',
    iconGradient: 'from-indigo-400 to-violet-500',
    icon: Palette,
  },
  {
    number: '06',
    title: 'Performance & Optimization',
    description:
      'Improving website loading speed, technical SEO, accessibility, mobile responsiveness, and overall Core Web Vitals performance.',
    problemSolved:
      'Resolves slow load times and weak search visibility so users and search engines reach your pages faster.',
    tools: ['Next.js SSR/SSG', 'Technical SEO', 'Code Splitting', 'MySQL Tuning'],
    glow: 'from-yellow-400/35 via-amber-500/20 to-transparent',
    iconGradient: 'from-yellow-400 to-amber-500',
    icon: Gauge,
  },
];

export default function ServicesPage() {
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi Zikrullah, I would like to discuss a website/web app project.'
  )}`;

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 px-6 py-24 text-gray-900 transition-colors duration-300 dark:bg-[#020617] dark:text-white sm:px-10 lg:px-16">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#FFAF00]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

      {/* Subtle Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f0a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            What I Can{' '}
            <span className="text-amber-600 dark:text-[#FFAF00]">
              Do for You
            </span>
          </h1>

          <p className="mt-5 text-base leading-7 text-gray-600 dark:text-gray-400 sm:text-lg">
            I help businesses and individuals build modern, responsive, and
            user-friendly digital experiences. From designing beautiful
            interfaces to developing fully functional web applications, I turn
            ideas into reliable digital solutions.
          </p>
        </motion.div>

        {/* 3-Column Service Cards Grid */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            const serviceQuoteHref = `/quote?service=${encodeURIComponent(
              service.title
            )}`;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-gray-200 bg-white/95 p-7 shadow-sm backdrop-blur-xl transition-colors duration-300 hover:border-[#FFAF00]/70 dark:border-slate-800/90 dark:bg-[#0B1120]/95 dark:shadow-2xl dark:shadow-black/40"
              >
                {/* Hover Radial Glow */}
                <div
                  className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br ${service.glow} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div>
                  {/* Top Row: Glowing Icon + Number (01..06) */}
                  <div className="relative flex items-center justify-between">
                    <div className="relative">
                      <div
                        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.iconGradient} opacity-40 blur-lg transition-opacity duration-300 group-hover:opacity-80`}
                      />
                      <div
                        className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${service.iconGradient} text-black shadow-md`}
                      >
                        <Icon size={22} />
                      </div>
                    </div>

                    <span className="font-mono text-2xl font-bold tracking-tight text-gray-200 transition-colors group-hover:text-[#FFAF00]/70 dark:text-slate-800 dark:group-hover:text-[#FFAF00]/60">
                      {service.number}
                    </span>
                  </div>

                  {/* 1. Service Title */}
                  <h2 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">
                    {service.title}
                  </h2>

                  {/* 2. Short Description + Problem Solved */}
                  <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {service.description}
                  </p>

                  <p className="mt-3 rounded-xl border border-gray-100 bg-slate-50/80 px-3.5 py-2.5 text-xs leading-5 text-gray-700 dark:border-slate-800/80 dark:bg-[#020617]/80 dark:text-slate-300">
                    <span className="font-semibold text-amber-600 dark:text-[#FFAF00]">
                      Outcome:{' '}
                    </span>
                    {service.problemSolved}
                  </p>
                </div>

                {/* 3. Technologies / Tools + 4. CTA */}
                <div className="mt-6 pt-5 border-t border-gray-100 dark:border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {service.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-[11px] font-medium text-gray-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={serviceQuoteHref}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 transition-colors group-hover:text-amber-600 dark:text-[#FFAF00] dark:group-hover:text-amber-300"
                  >
                    <span>Let&apos;s Discuss</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#FFAF00]/40 bg-white p-8 shadow-sm dark:bg-[#0B1120] sm:p-10 lg:flex-row lg:items-center"
        >
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Have a project in mind? Let&apos;s build something great together.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-600 dark:text-gray-400 sm:text-base">
              Share your requirements to get a clear timeline and quote, or
              message directly on WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFAF00] px-6 py-3.5 text-sm font-semibold text-black shadow-md shadow-amber-500/20 transition hover:bg-amber-400"
            >
              Get a Quote
              <ArrowUpRight size={17} />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3.5 text-sm font-semibold text-gray-900 transition hover:border-[#FFAF00] dark:border-slate-700 dark:text-white"
            >
              <MessageCircle size={17} className="text-emerald-500" />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </main>
  );
}