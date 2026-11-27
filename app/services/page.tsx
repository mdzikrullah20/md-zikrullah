'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Code2,
  Gauge,
  Globe,
  Layers,
  Server,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  stack: string[];
  icon: React.ElementType;
  popular?: boolean;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Applications',
    tagline: 'End-to-End Scalable Products',
    description:
      'Custom, production-ready web applications engineered with clean architecture, secure authentication, and responsive user interfaces.',
    deliverables: [
      'Custom Next.js & React frontend architecture',
      'REST API & database schema design',
      'Role-based authentication & admin dashboards',
      'Production deployment & CI/CD setup',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'MongoDB'],
    icon: Code2,
    popular: true,
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce & Catalog Platforms',
    tagline: 'High-Converting Online Stores',
    description:
      'Fast, mobile-first storefronts and product catalogs with cart workflows, invoicing, order tracking, and instant WhatsApp inquiry integration.',
    deliverables: [
      'Product catalog, filtering & search',
      'Cart, checkout & automated invoicing',
      'WhatsApp click-to-chat & EmailJS workflows',
      'SEO-ready product pages & fast load times',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'TypeScript', 'MySQL', 'Vercel'],
    icon: ShoppingBag,
  },
  {
    id: 'ai-integration',
    title: 'AI Features & Automation',
    tagline: 'Intelligent Web Workflows',
    description:
      'Practical AI integrations for websites and internal tools—from automated appointment assistants and chatbots to structured content workflows.',
    deliverables: [
      'Custom LLM & API integrations',
      'Automated booking & customer assistants',
      'Structured prompt pipelines & FastAPI backends',
      'Real-time streaming responses in React',
    ],
    stack: ['Python', 'FastAPI', 'Next.js', 'AI APIs', 'TypeScript'],
    icon: Bot,
  },
  {
    id: 'business-websites',
    title: 'Business & Clinic Websites',
    tagline: 'Modern Digital Presence',
    description:
      'Clean, high-contrast websites tailored for clinics, hospitals, startups, and local businesses looking to convert visitors into clients.',
    deliverables: [
      'Custom UI/UX tailored to your brand',
      'Online appointment & contact forms',
      'Local SEO & Google Maps visibility optimization',
      'Mobile-responsive & accessible design',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'SEO'],
    icon: Globe,
  },
  {
    id: 'api-backend',
    title: 'Backend & API Development',
    tagline: 'Reliable Server Architecture',
    description:
      'Maintainable server-side systems, third-party API integrations, and structured relational or NoSQL databases built for reliability.',
    deliverables: [
      'RESTful API endpoints & documentation',
      'MySQL & MongoDB database optimization',
      'Payment, email & webhook integrations',
      'Error handling, validation & rate limiting',
    ],
    stack: ['Node.js', 'Express.js', 'Python', 'MySQL', 'REST API'],
    icon: Server,
  },
  {
    id: 'ui-performance',
    title: 'UI Modernization & Optimization',
    tagline: 'Speed, Polish & Core Web Vitals',
    description:
      'Upgrade legacy interfaces into modern, animated experiences while improving Lighthouse scores, bundle size, and rendering speed.',
    deliverables: [
      'Dark/light theme & design system refresh',
      'Framer Motion micro-interactions',
      'Image, font & code-splitting optimization',
      'TypeScript migration & clean refactoring',
    ],
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
    icon: Gauge,
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Scope',
    description:
      'We discuss your goals, target audience, features, and timeline to define a clear technical roadmap.',
  },
  {
    step: '02',
    title: 'UI/UX & Architecture',
    description:
      'I design clean wireframes, choose the right data models, and establish a consistent visual system.',
  },
  {
    step: '03',
    title: 'Agile Development',
    description:
      'Iterative full-stack implementation with regular progress previews so you can test features early.',
  },
  {
    step: '04',
    title: 'Launch & Support',
    description:
      'Production deployment, performance checks, SEO setup, and post-launch guidance.',
  },
];

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white dark:bg-[#020617] text-gray-900 dark:text-white transition-colors duration-300">
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#FFAF00]/10 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      {/* ================= HERO ================= */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-28 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
        

          <h1 className="text-4xl sm:text-5xl lg:text-4xl font-bold tracking-tight leading-tight text-gray-900 dark:text-white">
            Turning Ideas Into{' '}
            <span className="text-amber-600 dark:text-[#FFAF00]">
              Scalable Software.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-gray-600 dark:text-gray-400">
            From high-converting business websites and e-commerce platforms to
            full-stack web applications and AI integrations—built with clean code
            and modern UI.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/getquote"
              className="inline-flex h-12 w-auto px-4 items-center justify-center gap-2 rounded-full bg-[#FFAF00] px-7 text-sm font-semibold text-black shadow-md shadow-amber-500/20 transition hover:bg-amber-400"
            >
              <span>Request a Quote</span>
              <ArrowUpRight size={17} className="shrink-0" />
            </Link>

            <Link
              href="/#projects"
              className="inline-flex h-12 w-auto px-4 items-center justify-center gap-2 rounded-full border-2 border-[#FFAF00] px-7 text-sm font-semibold text-gray-900 dark:text-white transition hover:bg-[#FFAF00]/10"
            >
              <span>View Projects</span>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ================= SERVICES GRID ================= */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-7 shadow-sm dark:shadow-xl dark:shadow-black/40 transition-all duration-300 hover:border-amber-500/60 dark:hover:border-[#FFAF00]/60"
              >
                {service.popular && (
                  <span className="absolute right-5 top-5 rounded-full bg-[#FFAF00] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-black shadow-sm">
                    Most Requested
                  </span>
                )}

                <div>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100/80 dark:bg-yellow-900/50 text-amber-700 dark:text-[#FFAF00] transition-transform group-hover:scale-105">
                    <Icon size={24} strokeWidth={1.7} />
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-[#FFAF00]">
                    {service.tagline}
                  </p>

                  <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-gray-900 dark:text-white transition-colors group-hover:text-amber-600 dark:group-hover:text-[#FFAF00]">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {service.description}
                  </p>

                  {/* Deliverables */}
                  <ul className="mt-6 space-y-2.5 border-t border-gray-200 dark:border-slate-800 pt-5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-amber-600 dark:text-[#FFAF00]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack & Aligned Card Action */}
                <div className="mt-7 pt-5 border-t border-gray-200 dark:border-slate-800">
                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-gray-200 dark:border-slate-700/80 bg-white dark:bg-[#020617] px-2.5 py-1 text-[11px] font-medium text-gray-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/get-quote"
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-amber-500/40 dark:border-[#FFAF00]/40 bg-amber-50/60 dark:bg-[#FFAF00]/10 px-4 text-sm font-semibold text-amber-700 dark:text-[#FFAF00] transition hover:bg-[#FFAF00] hover:text-black hover:border-[#FFAF00]"
                  >
                    <span>Start a project</span>
                    <ArrowUpRight size={16} className="shrink-0" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ================= WORKFLOW PROCESS ================= */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-[#FFAF00]">
            <Layers size={15} className="shrink-0" />
            How I Work
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            From Concept to{' '}
            <span className="text-amber-600 dark:text-[#FFAF00]">
              Production.
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 shadow-sm"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFAF00] text-xs font-bold text-black">
                {item.step}
              </span>

              <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CTA BANNER ================= */}
      <section className="mx-auto max-w-5xl px-6 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-8 py-14 text-center shadow-sm dark:shadow-2xl dark:shadow-black/50 md:px-12"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#FFAF00]/15 blur-3xl" />

          <h2 className="relative text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl">
            Ready to build your{' '}
            <span className="text-amber-600 dark:text-[#FFAF00]">
              next project?
            </span>
          </h2>

          <p className="relative mx-auto mt-4 max-w-xl text-base text-gray-600 dark:text-gray-400">
            Share your project requirements, timeline, and goals—I&apos;ll get
            back to you with a clear plan and estimate.
          </p>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/getquote"
              className="inline-flex h-12 w-auto px-4 items-center justify-center gap-2 rounded-full bg-[#FFAF00] px-7 text-sm font-semibold text-black shadow-md shadow-amber-500/20 transition hover:bg-amber-400"
            >
              <span>Get a Free Quote</span>
              <ArrowUpRight size={17} className="shrink-0" />
            </Link>

            <a
              href="mailto:work.zikrullah@gmail.com"
              className="inline-flex h-12 w-auto px-4  items-center justify-center gap-2 rounded-full border-2 border-[#FFAF00] px-7 text-sm font-semibold text-gray-900 dark:text-white transition hover:bg-[#FFAF00]/10"
            >
              <span>Email Directly</span>
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}