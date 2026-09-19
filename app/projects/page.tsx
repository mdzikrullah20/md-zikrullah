"use client";

import React, { useState } from "react";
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
      className="relative overflow-hidden bg-white py-24 text-black dark:bg-[#080808] dark:text-white"
    >
      {/* Background Yellow Glow Accents */}
      <div className="pointer-events-none absolute left-[-100px] top-10 h-96 w-96 rounded-full bg-yellow-400/15 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-100px] bottom-10 h-96 w-96 rounded-full bg-yellow-400/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border-2 border-black bg-yellow-400 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:border-yellow-400 dark:shadow-[3px_3px_0px_0px_rgba(250,204,21,1)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-black opacity-75 dark:bg-black" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-black" />
              </span>
              Future Concepts
            </div>

            <h2 className="text-4xl font-black tracking-tight text-black sm:text-6xl dark:text-white">
              Building What&apos;s{" "}
              <span className="bg-yellow-400 px-2 py-0.5 text-black dark:bg-yellow-400 dark:text-black">
                Next.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base font-medium leading-7 text-black dark:text-zinc-300 sm:text-lg">
              A collection of upcoming ideas, research, and experiments across
              Artificial Intelligence, Autonomous Swarms, and Modern Web Tech.
            </p>
          </div>

          {/* GitHub CTA */}
          <a
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-3 rounded-2xl border-2 border-black bg-white px-6 py-3.5 text-sm font-black text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-yellow-400 hover:shadow-none dark:border-white dark:bg-black dark:text-white dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] dark:hover:bg-yellow-400 dark:hover:text-black dark:hover:shadow-none"
          >
            <Github className="h-5 w-5" />
            <span>Explore GitHub</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="mb-12 flex items-center gap-3 overflow-x-auto pb-3">
          <div className="flex shrink-0 items-center gap-2 text-xs font-black uppercase tracking-wider text-black dark:text-yellow-400">
            <Filter className="h-4 w-4" />
            Filter
          </div>

          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-xl border-2 px-4 py-2 text-xs font-black transition-all ${
                  active
                    ? "border-black bg-yellow-400 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:border-yellow-400 dark:bg-yellow-400 dark:text-black"
                    : "border-black/20 bg-white text-black hover:border-black dark:border-white/20 dark:bg-zinc-900 dark:text-white dark:hover:border-yellow-400"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* PROJECT GRID */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="group relative overflow-hidden rounded-3xl border-2 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(250,204,21,1)] dark:border-white dark:bg-zinc-950 dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] dark:hover:border-yellow-400 dark:hover:shadow-[10px_10px_0px_0px_rgba(250,204,21,1)]"
            >
              {/* IMAGE WRAPPER */}
              <div className="relative aspect-[16/9] overflow-hidden border-b-2 border-black dark:border-white">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Index Number */}
                <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border-2 border-black bg-yellow-400 text-xs font-black text-black">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Status Badge */}
                <div className="absolute right-4 top-4 rounded-xl border-2 border-black bg-white px-3 py-1 text-[11px] font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:border-white">
                  {project.status}
                </div>

                {/* Category Pill */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl border-2 border-black bg-black px-3 py-1.5 text-xs font-bold text-white dark:border-white">
                  <span className="text-yellow-400">{project.icon}</span>
                  {project.category}
                </div>

                {/* Quick Preview Button */}
                <button
                  onClick={() => setActiveProject(project)}
                  className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-xl border-2 border-black bg-yellow-400 px-3 py-1.5 text-xs font-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition hover:bg-white"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview
                </button>
              </div>

              {/* CARD CONTENT */}
              <div className="p-6 sm:p-7">
                <p className="mb-1 text-xs font-black uppercase tracking-widest text-black dark:text-yellow-400">
                  {project.subtitle}
                </p>

                <h3 className="text-2xl font-black tracking-tight text-black dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-900 dark:text-zinc-300">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-black bg-zinc-100 px-3 py-1 text-[11px] font-bold text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card Footer Actions */}
                <div className="mt-7 flex gap-3 border-t-2 border-black/10 pt-5 dark:border-white/10">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-black bg-black py-3 text-xs font-black text-white transition hover:bg-yellow-400 hover:text-black dark:border-white dark:bg-white dark:text-black dark:hover:bg-yellow-400 dark:hover:text-black"
                  >
                    <Github className="h-4 w-4" />
                    GitHub Repository
                  </a>

                  <button
                    onClick={() => setActiveProject(project)}
                    className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-black bg-yellow-400 px-4 py-3 text-xs font-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition hover:bg-white dark:border-yellow-400"
                  >
                    <Layers3 className="h-4 w-4" />
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM CTA BANNER */}
        <div className="mt-16 overflow-hidden rounded-3xl border-2 border-black bg-yellow-400 p-8 text-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:border-white dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
           
              <div>
                <h3 className="text-2xl font-black sm:text-3xl">
                  More AI Experiments In Progress.
                </h3>
                <p className="mt-1 text-sm font-bold text-black/80">
                  Follow along on GitHub as these future concepts turn into working prototypes.
                </p>
              </div>
            </div>

            <a
              href={GITHUB_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-black bg-black px-6 py-3.5 text-sm font-black text-white transition hover:bg-white hover:text-black"
            >
              <Github className="h-4 w-4" />
              Follow GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* PROJECT PREVIEW MODAL */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-black bg-white p-6 shadow-[10px_10px_0px_0px_rgba(250,204,21,1)] dark:border-white dark:bg-zinc-950 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveProject(null)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border-2 border-black bg-yellow-400 font-black text-black transition hover:bg-black hover:text-white dark:border-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-6 pr-10">
              <span className="inline-block rounded-lg border-2 border-black bg-yellow-400 px-3 py-1 text-xs font-black uppercase text-black">
                {activeProject.status}
              </span>

              <h3 className="mt-3 text-3xl font-black text-black dark:text-white">
                {activeProject.title}
              </h3>

              <p className="mt-1 text-xs font-black uppercase tracking-wider text-zinc-600 dark:text-yellow-400">
                {activeProject.subtitle}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border-2 border-black dark:border-white">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="aspect-video w-full object-cover"
              />
            </div>

            <p className="mt-6 text-sm font-medium leading-relaxed text-zinc-900 dark:text-zinc-200">
              {activeProject.fullDescription}
            </p>

            {/* Technologies */}
            <div className="mt-6">
              <p className="mb-3 text-xs font-black uppercase tracking-widest text-black dark:text-yellow-400">
                Planned Tech Stack
              </p>

              <div className="flex flex-wrap gap-2">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border-2 border-black bg-zinc-100 px-3 py-1.5 text-xs font-black text-black dark:border-white dark:bg-zinc-900 dark:text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-8 flex gap-3">
              <a
                href={activeProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-black bg-black py-3.5 text-sm font-black text-white transition hover:bg-yellow-400 hover:text-black dark:border-white dark:bg-white dark:text-black dark:hover:bg-yellow-400 dark:hover:text-black"
              >
                <Github className="h-4 w-4" />
                View on GitHub
              </a>

              <button
                onClick={() => setActiveProject(null)}
                className="rounded-xl border-2 border-black bg-yellow-400 px-6 py-3.5 text-sm font-black text-black transition hover:bg-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}