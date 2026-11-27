"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Sparkles,
  Filter,
  Eye,
  X,
  Bot,
  BrainCircuit,
  Cpu,
  Mic,
  Layers3,
} from "lucide-react";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  image: string;
  category: string;
  technologies: string[];
  github: string;
  status: "Planned" | "Research" | "Prototype" | "Coming Soon";
  icon: React.ReactNode;
}

const GITHUB_PROFILE = "https://github.com/mdzikrullah20";

const PROJECTS_DATA: Project[] = [
  {
    id: "agent-swarm",
    title: "Autonomous Agent Swarm",
    subtitle: "Multi-Agent Intelligence Platform",
    description:
      "A future multi-agent AI platform where specialized AI agents collaborate to solve complex tasks through dynamic orchestration.",
    fullDescription:
      "The goal is to build a scalable multi-agent architecture where independent AI agents can communicate, delegate tasks and coordinate workflows. The platform is planned around autonomous task execution, agent memory and intelligent orchestration.",
    image:
      "https://images.unsplash.com/photo-1753726065899-f6592b49bdb2?q=80&w=1077&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Autonomous AI",
    technologies: ["Next.js", "Python", "LangGraph", "FastAPI", "Redis"],
    github: GITHUB_PROFILE,
    status: "Research",
    icon: <Bot className="h-4 w-4" />,
  },
  {
    id: "neural-vision",
    title: "Neural Vision Studio",
    subtitle: "Generative AI Vision Platform",
    description:
      "A future generative-AI workspace focused on image generation, visual experimentation and intelligent creative workflows.",
    fullDescription:
      "Neural Vision Studio is planned as an experimental platform for exploring generative computer vision. The project will focus on AI-assisted image creation, visual workflows and an interactive interface for experimenting with different models.",
    image:
      "https://images.unsplash.com/photo-1721734081214-1be31adce713?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Generative AI",
    technologies: ["Next.js", "Python", "PyTorch", "WebGPU", "Tailwind CSS"],
    github: GITHUB_PROFILE,
    status: "Planned",
    icon: <BrainCircuit className="h-4 w-4" />,
  },
  {
    id: "quantum-ml",
    title: "Quantum ML Optimizer",
    subtitle: "Machine Learning Optimization",
    description:
      "An experimental machine-learning project exploring optimization techniques for efficient model deployment.",
    fullDescription:
      "This project will explore how optimization techniques can improve machine-learning model efficiency. The initial research will focus on model compression, parameter optimization and efficient inference.",
    image:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80",
    category: "Machine Learning",
    technologies: ["Python", "JAX", "ONNX", "Qiskit", "TypeScript"],
    github: GITHUB_PROFILE,
    status: "Research",
    icon: <Cpu className="h-4 w-4" />,
  },
  {
    id: "voice-assistant",
    title: "AI Voice Assistant",
    subtitle: "Real-Time Voice Automation",
    description:
      "A future AI voice assistant designed for natural conversations, task automation and intelligent responses.",
    fullDescription:
      "The project aims to explore real-time voice interaction using speech recognition, language models and text-to-speech technologies. Future versions may integrate external APIs and automation workflows.",
    image:
      "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=1200&q=80",
    category: "Voice AI",
    technologies: ["Next.js", "TypeScript", "WebRTC", "Whisper", "AI APIs"],
    github: GITHUB_PROFILE,
    status: "Coming Soon",
    icon: <Mic className="h-4 w-4" />,
  },
  {
    id: "ai-study-platform",
    title: "AI Study Platform",
    subtitle: "Personalized Learning Assistant",
    description:
      "An AI-powered learning platform designed to help students organize study sessions and resolve complex concepts.",
    fullDescription:
      "The platform will combine personalized study planning with an AI doubt assistant. Students will be able to organize subjects, track learning progress and interact with an AI assistant for explanations.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    category: "AI Education",
    technologies: ["Next.js", "TypeScript", "Python", "FastAPI", "LLM"],
    github: GITHUB_PROFILE,
    status: "Planned",
    icon: <Sparkles className="h-4 w-4" />,
  },
  {
    id: "clinic-ai",
    title: "Clinic AI Agent",
    subtitle: "AI Appointment Automation",
    description:
      "An AI appointment assistant designed to help clinics handle appointment requests and identify available calendar slots.",
    fullDescription:
      "The project will explore an AI-powered clinic assistant capable of interacting with patients, understanding appointment requests and checking calendar availability.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    category: "AI Automation",
    technologies: ["Next.js", "TypeScript", "Python", "Google Calendar", "AI"],
    github: GITHUB_PROFILE,
    status: "Prototype",
    icon: <Bot className="h-4 w-4" />,
  },
];

const CATEGORIES = [
  "All",
  "Autonomous AI",
  "Generative AI",
  "Machine Learning",
  "Voice AI",
  "AI Education",
  "AI Automation",
];

export default function FeaturedProjects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter(
          (project) => project.category === selectedCategory
        );

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-slate-50 dark:bg-[#020617] py-24 text-gray-900 dark:text-white transition-colors duration-300"
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-[#FFAF00]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-16 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* HEADER */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            {/* Status Pill */}
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-amber-500/30 dark:border-[#FFAF00]/30 bg-amber-100/70 dark:bg-[#FFAF00]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-[#FFAF00]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 dark:bg-[#FFAF00] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-600 dark:bg-[#FFAF00]" />
              </span>
              Future Concepts
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
              Building What&apos;s{" "}
              <span className="text-amber-600 dark:text-[#FFAF00]">Next.</span>
            </h2>

            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-gray-600 dark:text-gray-400">
              A collection of upcoming ideas, research, and experiments across
              Artificial Intelligence, Autonomous Swarms, and Modern Web Tech.
            </p>
          </motion.div>

          {/* GitHub CTA */}
          <motion.a
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex w-fit items-center gap-2.5 rounded-full border-2 border-[#FFAF00] px-6 py-3.5 text-sm font-semibold text-gray-900 dark:text-white transition-all hover:bg-[#FFAF00] hover:text-black"
          >
            <Github className="h-5 w-5" />
            <span>Explore GitHub</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
        </div>

        {/* CATEGORY FILTERS */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="mb-12 flex items-center gap-2.5 overflow-x-auto pb-2"
        >
          <div className="mr-1 flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-[#FFAF00]">
            <Filter className="h-4 w-4" />
            Filter
          </div>

          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#FFAF00] text-black shadow-sm"
                    : "bg-gray-200/70 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700 hover:border-[#FFAF00] hover:text-amber-600 dark:hover:text-[#FFAF00]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </motion.div>

        {/* PROJECT GRID */}
        <div className="grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 backdrop-blur-sm shadow-sm transition-all duration-300 hover:border-[#FFAF00]/70 hover:shadow-xl hover:shadow-amber-500/5"
            >
              {/* IMAGE WRAPPER */}
              <div className="relative aspect-[16/9] overflow-hidden border-b border-gray-200 dark:border-gray-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />

                {/* Index Number */}
                <div className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFAF00] text-xs font-bold text-black shadow-sm">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Status Badge */}
                <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-slate-900/80 backdrop-blur-md px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {project.status}
                </div>

                {/* Category Pill */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg border border-white/15 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-white">
                  <span className="text-[#FFAF00]">{project.icon}</span>
                  {project.category}
                </div>

                {/* Quick Preview Button */}
                <button
                  onClick={() => setActiveProject(project)}
                  className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-[#FFAF00] px-3.5 py-1.5 text-xs font-semibold text-black shadow-sm transition hover:bg-amber-400 cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview
                </button>
              </div>

              {/* CARD CONTENT */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-[#FFAF00]">
                    {project.subtitle}
                  </p>

                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-[#FFAF00] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-400">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100/80 dark:bg-gray-800/60 px-3 py-1 text-xs font-medium text-gray-800 dark:text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-7 flex gap-3 border-t border-gray-200 dark:border-gray-800 pt-5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FFAF00] py-2.5 px-4 text-xs sm:text-sm font-semibold text-black transition hover:bg-amber-400"
                  >
                    <Github className="h-4 w-4" />
                    GitHub Repository
                  </a>

                  <button
                    onClick={() => setActiveProject(project)}
                    className="flex items-center justify-center gap-1.5 rounded-full border-2 border-[#FFAF00] px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-900 dark:text-white transition hover:bg-[#FFAF00]/10 cursor-pointer"
                  >
                    <Layers3 className="h-4 w-4 text-amber-600 dark:text-[#FFAF00]" />
                    Details
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* BOTTOM CTA BANNER */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 overflow-hidden rounded-2xl border border-amber-500/30 dark:border-[#FFAF00]/30 bg-white dark:bg-gray-900/60 backdrop-blur-sm p-8 sm:p-10 shadow-sm"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                More AI Experiments{" "}
                <span className="text-amber-600 dark:text-[#FFAF00]">
                  In Progress.
                </span>
              </h3>
              <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-400">
                Follow along on GitHub as these future concepts turn into
                working prototypes.
              </p>
            </div>

            <a
              href={GITHUB_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FFAF00] px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-amber-400"
            >
              <Github className="h-4 w-4" />
              Follow GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative code tags */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.15 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="pointer-events-none absolute top-14 left-10 hidden font-mono text-sm text-purple-600 dark:text-purple-300 md:block"
      >
        {"<projects>"}
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.15 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="pointer-events-none absolute bottom-14 right-10 hidden font-mono text-sm text-purple-600 dark:text-purple-300 md:block"
      >
        {"</projects>"}
      </motion.div>

      {/* PROJECT PREVIEW MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0B1120] p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                aria-label="Close preview"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-gray-200/80 dark:bg-gray-800 text-gray-700 dark:text-gray-300 transition hover:bg-[#FFAF00] hover:text-black cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mb-6 pr-10">
                <span className="inline-block rounded-full bg-[#FFAF00] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-black">
                  {activeProject.status}
                </span>

                <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  {activeProject.title}
                </h3>

                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-[#FFAF00]">
                  {activeProject.subtitle}
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="aspect-video w-full object-cover"
                />
              </div>

              <p className="mt-6 text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                {activeProject.fullDescription}
              </p>

              {/* Technologies */}
              <div className="mt-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-[#FFAF00]">
                  Planned Tech Stack
                </p>

                <div className="flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800/70 px-3 py-1.5 text-xs font-medium text-gray-800 dark:text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FFAF00] py-3 px-6 text-sm font-semibold text-black transition hover:bg-amber-400"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                </a>

                <button
                  onClick={() => setActiveProject(null)}
                  className="rounded-full border-2 border-[#FFAF00] px-6 py-3 text-sm font-semibold text-gray-900 dark:text-white transition hover:bg-[#FFAF00]/10 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}