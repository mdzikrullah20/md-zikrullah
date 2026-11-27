'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

export default function GetQuote() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section
      id="get-quote"
      className="relative overflow-hidden bg-white dark:bg-[#020617] px-6 py-24 text-gray-900 dark:text-white transition-colors duration-300 sm:px-10 lg:px-16"
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#FFAF00]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        {/* ================= LEFT ================= */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="lg:sticky lg:top-24"
        >
          {/* Heading */}
          <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
            Have a project
            <br />
            <span className="text-amber-600 dark:text-[#FFAF00]">in mind?</span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 dark:text-gray-400 sm:text-lg">
            Tell me about your project, idea, or business. Share your
            requirements and I&apos;ll get back to you with the next steps.
          </p>

          {/* Animated Accent Line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 h-1 rounded-full bg-[#FFAF00]"
          />

          {/* Contact info */}
          <div className="mt-10 space-y-5">
            <a
              href="mailto:work.zikrullah@gmail.com"
              className="group flex items-center gap-4"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] text-amber-600 dark:text-[#FFAF00] transition-all group-hover:border-[#FFAF00] group-hover:bg-[#FFAF00] group-hover:text-black">
                <Mail size={18} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Email
                </p>
                <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white transition-colors group-hover:text-amber-600 dark:group-hover:text-[#FFAF00]">
                  work.zikrullah@gmail.com
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] text-amber-600 dark:text-[#FFAF00]">
                <MapPin size={18} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                  Hyderabad, India
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] text-amber-600 dark:text-[#FFAF00]">
                <Phone size={18} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Availability
                </p>
                <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                  Open for selected projects
                </p>
              </div>
            </div>
          </div>

          {/* Bottom statement */}
          <div className="mt-12 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-5 shadow-sm">
            <p className="text-sm leading-6 text-gray-600 dark:text-slate-300">
              From websites and web applications to AI-powered products,
              I&apos;m interested in building useful digital experiences.
            </p>
          </div>
        </motion.div>

        {/* ================= RIGHT FORM ================= */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 shadow-sm dark:shadow-2xl dark:shadow-black/50 sm:p-8 lg:p-10"
        >
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Let&apos;s build something{' '}
              <span className="text-amber-600 dark:text-[#FFAF00]">great.</span>
            </h3>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex min-h-[500px] flex-col items-center justify-center text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFAF00] text-black shadow-md shadow-amber-500/20">
                <CheckCircle2 size={30} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
                Request Sent!
              </h3>

              <p className="mt-3 max-w-md text-sm leading-6 text-gray-600 dark:text-gray-400">
                Thanks for sharing your project details. I&apos;ll review your
                requirements and get back to you.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-7 rounded-full border-2 border-[#FFAF00] px-6 py-3 text-sm font-semibold text-gray-900 dark:text-white transition hover:bg-[#FFAF00] hover:text-black cursor-pointer"
              >
                Send another request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name + Email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-800 dark:text-slate-200">
                    Full Name *
                  </label>

                  <input
                    required
                    type="text"
                    name="name"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-700/80 bg-white dark:bg-[#020617] px-4 py-3.5 text-sm text-gray-900 dark:text-white outline-none transition placeholder:text-gray-400 focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-800 dark:text-slate-200">
                    Email Address *
                  </label>

                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-700/80 bg-white dark:bg-[#020617] px-4 py-3.5 text-sm text-gray-900 dark:text-white outline-none transition placeholder:text-gray-400 focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20"
                  />
                </div>
              </div>

              {/* Phone + Company */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-800 dark:text-slate-200">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-700/80 bg-white dark:bg-[#020617] px-4 py-3.5 text-sm text-gray-900 dark:text-white outline-none transition placeholder:text-gray-400 focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-800 dark:text-slate-200">
                    Company / Organization
                  </label>

                  <input
                    type="text"
                    name="company"
                    placeholder="Company name"
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-700/80 bg-white dark:bg-[#020617] px-4 py-3.5 text-sm text-gray-900 dark:text-white outline-none transition placeholder:text-gray-400 focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20"
                  />
                </div>
              </div>

              {/* Project Type */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800 dark:text-slate-200">
                  Project Type *
                </label>

                <select
                  required
                  name="projectType"
                  defaultValue=""
                  className="w-full rounded-xl border border-gray-200 dark:border-slate-700/80 bg-white dark:bg-[#020617] px-4 py-3.5 text-sm text-gray-900 dark:text-white outline-none transition focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20"
                >
                  <option value="" disabled>
                    Select project type
                  </option>
                  <option>Website</option>
                  <option>Web Application</option>
                  <option>Mobile Application</option>
                  <option>AI / ML Project</option>
                  <option>E-commerce</option>
                  <option>Portfolio Website</option>
                  <option>API / Backend</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Budget + Timeline */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-800 dark:text-slate-200">
                    Estimated Budget
                  </label>

                  <select
                    name="budget"
                    defaultValue=""
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-700/80 bg-white dark:bg-[#020617] px-4 py-3.5 text-sm text-gray-900 dark:text-white outline-none transition focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20"
                  >
                    <option value="" disabled>
                      Select budget
                    </option>
                    <option>₹10,000 – ₹25,000</option>
                    <option>₹25,000 – ₹50,000</option>
                    <option>₹50,000 – ₹1,00,000</option>
                    <option>₹1,00,000+</option>
                    <option>Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-800 dark:text-slate-200">
                    Expected Timeline
                  </label>

                  <select
                    name="timeline"
                    defaultValue=""
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-700/80 bg-white dark:bg-[#020617] px-4 py-3.5 text-sm text-gray-900 dark:text-white outline-none transition focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20"
                  >
                    <option value="" disabled>
                      Select timeline
                    </option>
                    <option>Less than 2 weeks</option>
                    <option>2 – 4 weeks</option>
                    <option>1 – 2 months</option>
                    <option>2 – 3 months</option>
                    <option>Flexible</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800 dark:text-slate-200">
                  Tell Me About Your Project *
                </label>

                <textarea
                  required
                  name="message"
                  rows={6}
                  placeholder="Describe your idea, requirements, features, goals, or anything else you think is important..."
                  className="w-full resize-none rounded-xl border border-gray-200 dark:border-slate-700/80 bg-white dark:bg-[#020617] px-4 py-3.5 text-sm text-gray-900 dark:text-white outline-none transition placeholder:text-gray-400 focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="cursor-pointer group flex w-full items-center justify-center gap-3 rounded-full bg-[#FFAF00] px-6 py-4 text-sm font-semibold text-black shadow-md shadow-amber-500/20 transition-all duration-300 hover:bg-amber-400"
              >
                Request a Quote
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-center text-xs text-gray-500 dark:text-gray-400">
                Your information will only be used to discuss your project.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}