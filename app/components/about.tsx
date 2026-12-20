"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Code2, Palette, Zap, Users, BookOpen, Trophy, MapPin } from "lucide-react";

export default function AboutPage() {
  const skills = [
    // Frontend
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    // Backend & APIs
    "Node.js",
    "Express.js",
    "PHP",
    "CodeIgniter",
    "Python",
    "FastAPI",
    // AI Engineering (2026 focus)
    "Generative AI",
    "LLMs",
    "AI API Integration",
    "RAG",
    "AI Agents",
    // Databases & Tooling
    "MySQL",
    "MongoDB",
    "SQL",
    "Git",
    "GitHub",
  ];

  const features = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Clean Code",
      description:
        "Writing maintainable, scalable code across frontend, backend, and service boundaries.",
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "UI/UX Focus",
      description:
        "Building responsive, accessible interfaces that keep workflows clear and fast.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Performance",
      description:
        "Optimizing rendering, API latency, and queries for dependable production speed.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Collaboration",
      description:
        "Working across engineering, product, and design handoffs with clear documentation.",
    },
 {
  icon: <BookOpen className="w-6 h-6" />,
  title: "Applied AI Development",
  description:
    "Building AI-powered applications with LLMs, RAG pipelines, intelligent workflows, and agentic systems.",
},
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Quality Driven",
      description:
        "Prioritizing predictable releases, thorough API testing, and practical outcomes.",
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen pt-20 pb-12 bg-slate-50 dark:bg-[#0F172A] overflow-hidden transition-colors duration-300"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-16">
        {/* Main Section - Text Left, Image Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-24">
          {/* Left Side - Text Content */}
          <div className="space-y-6 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4 text-gray-900 dark:text-white">
                About <span className="text-amber-600 dark:text-[#FFAF00]">Me</span>
              </h1>
              <p className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                Hyderabad, India
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-base text-gray-600 dark:text-gray-300 leading-relaxed"
            >
              I&lsquo;m Md Zikrullah, a Software Engineer and Full-Stack Developer in
              Hyderabad building production web applications with React.js, Next.js,
              TypeScript, Node.js, and PHP, with growing hands-on work in AI
              engineering.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-gray-600 dark:text-gray-300 leading-relaxed text-base"
            >
              I focus on pragmatic system architecture, reliable APIs, and
              practical LLM-powered features—combining full-stack fundamentals with
              careful evaluation and UX polish.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-4 pt-4"
            >
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                What I Do
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start text-gray-600 dark:text-gray-300">
                  <span className="text-purple-600 dark:text-purple-400 mr-3 mt-1 flex items-center shrink-0">
                    <Image
                      src="/Images/arrow-circle.svg"
                      alt="Arrow icon"
                      width={28}
                      height={28}
                      className="w-7 h-7 sm:w-8 sm:h-8"
                    />
                  </span>
                  <span>
                    <strong className="text-gray-900 dark:text-white">
                      Full-Stack &amp; API Engineering:
                    </strong>{" "}
                    Building responsive React.js and Next.js interfaces backed by
                    Node.js, Express.js, PHP/CodeIgniter, FastAPI, SQL, and MongoDB.
                  </span>
                </li>
                <li className="flex items-start text-gray-600 dark:text-gray-300">
                  <span className="text-purple-600 dark:text-purple-400 mr-3 mt-1 flex items-center shrink-0">
                    <Image
                      src="/Images/arrow-circle.svg"
                      alt="Arrow icon"
                      width={28}
                      height={28}
                      className="w-7 h-7 sm:w-8 sm:h-8"
                    />
                  </span>
                  <span>
                    <strong className="text-gray-900 dark:text-white">
                      AI &amp; LLM Integration:
                    </strong>{" "}
                    Integrating model APIs, prompt workflows, retrieval-augmented
                    generation (RAG), and task-focused AI agents into web apps.
                  </span>
                </li>
                <li className="flex items-start text-gray-600 dark:text-gray-300">
                  <span className="text-purple-600 dark:text-purple-400 mr-3 mt-1 flex items-center shrink-0">
                    <Image
                      src="/Images/arrow-circle.svg"
                      alt="Arrow icon"
                      width={28}
                      height={28}
                      className="w-7 h-7 sm:w-8 sm:h-8"
                    />
                  </span>
                  <span>
                    <strong className="text-gray-900 dark:text-white">
                      Product Delivery &amp; Tooling:
                    </strong>{" "}
                    Structuring Git/GitHub workflows, Postman API verification, and
                    accessible UI patterns for real users.
                  </span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="pt-4"
            >
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.04 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.08, y: -4 }}
                    className="px-4 py-2 bg-gray-200/70 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-300 dark:border-gray-700
                      rounded-lg text-gray-800 dark:text-gray-300 text-sm font-medium
                      hover:border-amber-500 dark:hover:border-[#FFAF00] hover:text-amber-600 dark:hover:text-[#FFAF00] transition-all
                      cursor-default shadow-sm"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
              className="flex flex-wrap gap-4 pt-6"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-[#FFAF00] text-black rounded-full font-semibold hover:shadow-amber-500/40 transition-all text-sm sm:text-base cursor-pointer"
              >
                Get In Touch
              </motion.a>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-[#FFAF00] text-gray-900 dark:text-white rounded-full font-semibold hover:bg-[#FFAF00]/10 transition-all text-sm sm:text-base"
              >
                View Projects
              </motion.a>
            </motion.div>
          </div>

          {/* Right Side - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: [0, -5, 0],
                }}
                transition={{
                  opacity: { duration: 0.5 },
                  x: { duration: 0.85 },
                  y: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.3 },
                }}
                className="relative w-64 h-[400px] sm:w-72 sm:h-[450px] md:w-80 md:h-[500px] lg:w-[350px] lg:h-[550px] overflow-hidden cursor-pointer"
              >
                <Image
                  src="/Images/about-color.webp"
                  alt="Zikrullah's Profile Picture"
                  fill
                  sizes="(min-width: 1024px) 350px, (min-width: 768px) 320px, (min-width: 640px) 288px, 256px"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Why Work{" "}
            <span className="text-amber-600 dark:text-[#FFAF00]">With Me</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 shadow-sm dark:shadow-lg dark:shadow-black/30 hover:border-amber-500/60 dark:hover:border-[#FFAF00]/60 transition-all group cursor-pointer"
              >
                <div
                  className="w-12 h-12 rounded-xl bg-amber-100/80 dark:bg-yellow-900/50
                     flex items-center justify-center mb-4 text-amber-700 dark:text-[#FFAF00]
                     group-hover:scale-110 transition-transform"
                >
                  {feature.icon}
                </div>

                <h3
                  className="text-xl font-semibold text-gray-900 dark:text-white mb-2
                     group-hover:text-amber-600 dark:group-hover:text-[#FFAF00] transition-colors"
                >
                  {feature.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Decorative code tags */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ delay: 1, duration: 2 }}
        className="absolute top-32 left-10 text-purple-300 font-mono text-sm hidden xl:block"
      >
        {"<about>"}
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ delay: 1.2, duration: 2 }}
        className="absolute bottom-32 right-10 text-purple-300 font-mono text-sm hidden xl:block"
      >
        {"</about>"}
      </motion.div>
    </section>
  );
}