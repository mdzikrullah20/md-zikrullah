"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Pause,
  Play,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MessageSquare,
  Layers,
  Code2,
  Rocket,
  Quote,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                    DATA                                    */
/* -------------------------------------------------------------------------- */

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  image: string;
  bio: string;
  location: string;
  socials: {
    github?: string;
    linkedin?: string;
    email?: string;
  };
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "member-2",
    name: "Aarav Verma",
    role: "UI/UX & Brand Designer",
    specialty: "Figma · Design Systems · Motion",
    image: "/Images/team/member-2.webp",
    bio: "Crafts crisp interfaces, visual identities, and interactive prototypes that feel intentional and effortless to navigate.",
    location: "Hyderabad, IN",
    socials: {
      linkedin: "#",
      email: "mailto:work.zikrullah@gmail.com",
    },
  },
  {
    id: "member-3",
    name: "Sameer Khan",
    role: "Backend & DevOps Engineer",
    specialty: "PostgreSQL · Supabase · APIs",
    image: "/Images/team/member-3.webp",
    bio: "Builds reliable database schemas, webhook integrations, and fast deployment pipelines that keep products running smoothly.",
    location: "Hyderabad, IN",
    socials: {
      github: "#",
      linkedin: "#",
    },
  },
  {
    id: "member-4",
    name: "Rohan Mehta",
    role: "Frontend Developer",
    specialty: "React · Tailwind · Framer Motion",
    image: "/Images/team/member-4.webp",
    bio: "Focuses on responsive layouts, micro-interactions, and accessible components that feel fast across every device.",
    location: "Hyderabad, IN",
    socials: {
      github: "#",
      linkedin: "#",
    },
  },
];

interface ProcessStep {
  number: string;
  title: string;
  timeline: string;
  description: string;
  deliverable: string;
  icon: React.ElementType;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Quick Discovery, Zero Fluff",
    timeline: "Day 1–2",
    description:
      "We start with a short call or email to understand what you're building, who it's for, and what success looks like. No 20-page questionnaires.",
    deliverable: "Scope, timeline & clear fixed quote",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Structure & Visual Direction",
    timeline: "Day 3–5",
    description:
      "Before writing production code, we map out user flows and share a clean visual direction so you can see the look, feel, and layout early.",
    deliverable: "Interactive layout & design sign-off",
    icon: Layers,
  },
  {
    number: "03",
    title: "Build in Public, Ship Updates",
    timeline: "Week 1–3",
    description:
      "You get a live staging link early on instead of waiting weeks in the dark. We iterate fast based on real feedback and keep communication direct.",
    deliverable: "Live preview link & weekly check-ins",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch & Post-Launch Support",
    timeline: "Go-Live",
    description:
      "We handle deployment, domain setup, SEO basics, and mobile testing. After launch, we stick around to fix bugs and help you scale cleanly.",
    deliverable: "Production deploy & handoff guide",
    icon: Rocket,
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company?: string;
  initials: string;
  image?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "saurabh-sharma",
    quote:
      "One of the most dedicated developers I've worked with. Their ability to grasp complex requirements is impressive.",
    name: "Saurabh Sharma",
    role: "Software Engineer",
    initials: "SS",
    // image: "/images/testimonials/saurabh.jpg",
  },
];

/* -------------------------------------------------------------------------- */
/*                              1. TEAM SECTION                               */
/* -------------------------------------------------------------------------- */

const memberAt = (index: number) => {
  const count = TEAM_MEMBERS.length;
  return TEAM_MEMBERS[((index % count) + count) % count];
};

const bioColors = [
  "from-violet-600 to-fuchsia-800",
  "from-teal-600 to-blue-900",
  "from-rose-600 to-purple-900",
];

export function TeamSection() {
  const carousel = useRef<HTMLDivElement>(null);
  const inView = useInView(carousel, { once: true, amount: 0.12 });
  const [position, setPosition] = useState(0);
  const [pinned, setPinned] = useState<number | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const previousButton = useRef<HTMLButtonElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const visible = useInView(carousel, { amount: 0.25 });
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [focused, setFocused] = useState(false);
  const autoplay = visible && !reducedMotion && !paused && !interacting && !focused
    && pinned === null && preview === null;

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setPosition((current) => current + 1);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [autoplay]);

  const closeBio = () => {
    setPinned(null);
    setPreview(null);
  };
  const move = (step: number) => {
    closeBio();
    setPosition((current) => current + step);
  };
  const current = memberAt(position);
  const active = TEAM_MEMBERS.indexOf(current);
  const arrow = "grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-indigo-200 bg-white text-indigo-700 shadow-sm transition-colors hover:bg-indigo-50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300";

  return (
    <section
      id="team"
      aria-label="Our team"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeBio();
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const forward = event.key === "ArrowRight";
        (forward ? nextButton : previousButton).current?.focus();
        move(forward ? 1 : -1);
      }}
      className="relative isolate overflow-hidden bg-white px-6 py-20 text-slate-950 transition-colors duration-300 dark:bg-[#020218] dark:text-white"
      style={{ fontFamily: "var(--font-geist-sans), sans-serif" }}
    >
      <div
        aria-hidden
        className="absolute top-5 left-1/2 -z-10 aspect-square w-[min(88vw,31rem)] -translate-x-1/2 rounded-full border border-indigo-100 dark:border-[#202151]"
      />
      <motion.h2
        initial={reducedMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reducedMotion ? 0 : 0.55 }}
        className="mb-12 text-center text-[clamp(1.35rem,6.6vw,3.125rem)] leading-none font-light tracking-[-0.065em]"
      >
        Partnered with most of the
        <span
          className="mx-auto block w-fit px-2 pb-2 bg-gradient-to-r from-blue-600 via-violet-600 to-pink-600 dark:from-[#8492ff] dark:via-[#7583ff] dark:to-[#6573db] bg-clip-text text-[1.08em] tracking-[-0.055em] text-transparent italic"
          style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
        >
          top people at each industry
        </span>
      </motion.h2>

      <div
        ref={carousel}
        className="mx-auto flex max-w-7xl items-center gap-1 sm:gap-3 lg:gap-5"
        onPointerEnter={(event) => setInteracting(event.pointerType === "mouse")}
        onPointerDown={() => setInteracting(true)}
        onPointerUp={(event) => setInteracting(event.pointerType === "mouse")}
        onPointerLeave={() => setInteracting(false)}
        onPointerCancel={() => setInteracting(false)}
        onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        <button ref={previousButton} type="button" aria-label="Previous team member" className={arrow} onClick={() => move(-1)}>
          <ChevronLeft size={18} strokeWidth={1.4} />
        </button>
        <motion.div
          className="relative mx-auto w-full max-w-[320px] min-w-0 touch-pan-y overflow-hidden sm:max-w-[720px] lg:max-w-none"
          onPanEnd={(_, { offset }) => {
            if (Math.abs(offset.x) > Math.max(40, Math.abs(offset.y))) move(offset.x < 0 ? 1 : -1);
          }}
        >
          {/* Each slot includes its gutter so the slide distance scales with the cards. */}
          <div className="relative -mx-2.5">
            <div aria-hidden className="w-full px-2.5 sm:w-1/2 lg:w-1/3">
              <div className="aspect-[4/5] min-h-[260px]" />
            </div>
            {[-1, 0, 1, 2, 3].map((slot) => {
              const index = position + slot;
              const member = memberAt(index);
              const open = (pinned ?? preview) === index;
              const duration = reducedMotion ? 0 : 0.38;
              return (
                <motion.div
                  key={index}
                  aria-hidden={slot < 0 || slot >= TEAM_MEMBERS.length}
                  initial={false}
                  animate={{ x: String(slot * 100) + "%" }}
                  transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-0 left-0 h-full w-full px-2.5 sm:w-1/2 lg:w-1/3"
                >
                  <motion.article
                    initial={false}
                    animate={inView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
                    transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : Math.max(slot, 0) * 0.08, ease: "easeOut" }}
                    className="relative h-full overflow-hidden rounded-[20px] bg-[#08082c] text-white select-none"
                  >
                    <Image
                      src={member.image}
                      alt=""
                      fill
                      draggable={false}
                      sizes="(min-width: 1024px) 374px, 350px"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#121337] via-[#101133]/75 to-transparent" />
                    <motion.div
                      aria-hidden
                      initial={false}
                      animate={{ opacity: open ? 1 : 0 }}
                      transition={{ duration }}
                      className={`absolute inset-0 bg-gradient-to-br ${bioColors[TEAM_MEMBERS.indexOf(member) % bioColors.length]} dark:bg-none dark:bg-[#211e87]`}
                    >
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage: "linear-gradient(#ffffff0c 1px,transparent 1px),linear-gradient(90deg,#ffffff0c 1px,transparent 1px),radial-gradient(ellipse,#524abb88,transparent 75%)",
                          backgroundSize: "36px 36px,36px 36px,100% 100%",
                          maskImage: "linear-gradient(transparent,black 30%,black 70%,transparent)",
                        }}
                      />
                    </motion.div>
                    <motion.div
                      initial={false}
                      animate={{ top: open ? "0%" : "100%", y: open ? "0%" : "-100%" }}
                      transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 px-4 py-6"
                    >
                      <h3 className="text-xl leading-tight font-medium tracking-[-0.045em]">{member.name}</h3>
                      <p className="mt-1 text-[11px] leading-tight text-indigo-100 dark:text-[#b8c1ff]">{member.role}</p>
                    </motion.div>
                    <motion.p
                      id={`team-bio-${index}`}
                      aria-hidden={!open}
                      initial={false}
                      animate={{ opacity: open ? 1 : 0, y: open || reducedMotion ? 0 : 14 }}
                      transition={{ duration: duration * 0.65, delay: open ? duration * 0.35 : 0 }}
                      className="absolute inset-x-4 bottom-6 text-xs leading-snug text-indigo-50"
                    >
                      {member.bio}
                    </motion.p>
                    {slot >= 0 && slot < TEAM_MEMBERS.length && (
                      <button
                        type="button"
                        aria-label={`${member.name} biography`}
                        aria-expanded={open}
                        aria-controls={`team-bio-${index}`}
                        aria-describedby={open ? `team-bio-${index}` : undefined}
                        onPointerEnter={(event) => {
                          if (event.pointerType === "mouse") setPreview(index);
                        }}
                        onPointerLeave={() => setPreview(null)}
                        onClick={() => {
                          setPreview(null);
                          setPinned(pinned === index ? null : index);
                        }}
                        className={`absolute inset-0 cursor-pointer rounded-[20px] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white ${
                          slot === 0 ? "" : slot === 1 ? "hidden sm:block" : "hidden lg:block"
                        }`}
                      />
                    )}
                  </motion.article>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
        <button ref={nextButton} type="button" aria-label="Next team member" className={arrow} onClick={() => move(1)}>
          <ChevronRight size={18} strokeWidth={1.4} />
        </button>
      </div>
      <p className="sr-only" aria-live={autoplay ? "off" : "polite"}>{current.name}, {current.role}</p>
      <div className="mx-auto mt-5 flex max-w-[390px] items-center gap-3">
        <div className="h-0.5 flex-1 bg-indigo-100 dark:bg-white/10" aria-hidden>
          <div
            className="h-full bg-gradient-to-r from-blue-600 via-violet-600 to-pink-600 dark:bg-none dark:bg-white/90 motion-safe:transition-transform motion-safe:duration-300"
            style={{ width: String(100 / TEAM_MEMBERS.length) + "%", transform: "translateX(" + active * 100 + "%)" }}
          />
        </div>
        {!reducedMotion && (
          <button
            type="button"
            aria-label={paused ? "Resume automatic scrolling" : "Pause automatic scrolling"}
            className={arrow}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        )}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                       2. WORKING TOGETHER SECTION                          */
/* -------------------------------------------------------------------------- */

export function WorkingTogetherSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="process"
      className="relative w-full bg-white py-20 px-6 text-slate-900 border-t border-indigo-100 transition-colors duration-300 dark:bg-[#09090B] dark:text-zinc-100 dark:border-zinc-900"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#2563EB]" />
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-slate-600 dark:text-zinc-400">
                How We Work
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-6">
              What it’s like working together.
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed mb-8">
              You talk directly to the people building your product—no account
              managers, no vague status updates, and no disappearing after the
              invoice clears.
            </p>

            <div className="space-y-3 pt-6 border-t border-indigo-100 dark:border-zinc-800/80 mb-8">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-zinc-400">Communication</span>
                <span className="text-slate-800 dark:text-zinc-200 font-medium">
                  Email · Slack · Calls
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-zinc-400">Typical Response</span>
                <span className="text-slate-800 dark:text-zinc-200 font-medium">
                  Within a few hours
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-zinc-400">Updates</span>
                <span className="text-slate-800 dark:text-zinc-200 font-medium">
                  Live staging links, not screenshots
                </span>
              </div>
            </div>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#FFAF00] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors"
            >
              Start a conversation
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Interactive Steps Right Column */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeIndex === index;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`relative cursor-pointer rounded-xl border p-6 sm:p-7 transition-all duration-300 ${
                    isActive
                      ? "bg-indigo-50 border-indigo-300 shadow-xl shadow-indigo-100/50 dark:bg-[#111114] dark:border-zinc-600/80 dark:shadow-black/40"
                      : "bg-white border-slate-200 hover:border-indigo-300 dark:bg-[#0C0C0F] dark:border-zinc-800/70 dark:hover:border-zinc-700"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`text-xs font-mono tracking-wider px-2.5 py-1 rounded-md border transition-colors ${
                          isActive
                            ? "border-[#2563EB]/60 bg-[#2563EB]/10 text-blue-700 dark:text-[#60A5FA]"
                            : "border-slate-200 bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900/60 text-slate-600 dark:text-zinc-400"
                        }`}
                      >
                        {step.number}
                      </span>
                      <h3 className="text-lg sm:text-xl font-semibold text-slate-950 dark:text-white tracking-tight">
                        {step.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline-block text-xs text-slate-600 dark:text-zinc-400">
                        {step.timeline}
                      </span>
                      <Icon
                        className={`w-4 h-4 transition-colors ${
                          isActive ? "text-[#3B82F6]" : "text-zinc-600"
                        }`}
                      />
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-4">
                    {step.description}
                  </p>

                  <div className="flex items-center gap-2 pt-3 border-t border-indigo-100 dark:border-zinc-800/60 text-xs">
                    <span className="text-slate-600 dark:text-zinc-400">You get:</span>
                    <span className="text-slate-800 dark:text-zinc-200 font-medium">
                      {step.deliverable}
                    </span>
                  </div>

                  <div
                    className={`absolute left-0 top-6 bottom-6 w-[2px] rounded-full bg-gradient-to-b from-[#2563EB] to-[#7C3AED] transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                          3. TESTIMONIALS SECTION                           */
/* -------------------------------------------------------------------------- */



/* -------------------------------------------------------------------------- */
/*                             COMBINED EXPORT                                */
/* -------------------------------------------------------------------------- */

export default function PortfolioSections() {
  return (
    <div className="w-full">
      <TeamSection />
      <WorkingTogetherSection />
    </div>
  );
}
