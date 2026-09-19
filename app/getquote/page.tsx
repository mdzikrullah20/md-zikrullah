'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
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
      className="relative overflow-hidden bg-purple-100 px-6 py-24 text-black sm:px-10 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">

        {/* ================= LEFT ================= */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="lg:sticky lg:top-24"
        >
          {/* Small label */}
        

          {/* Heading */}
          <h2 className="max-w-xl text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Have a project
            <br />
            <span className="text-yellow-400">in mind?</span>
          </h2>

          <p className="mt-7 max-w-lg text-base leading-7 text-gray-600 sm:text-lg">
            Tell me about your project, idea, or business. Share your
            requirements and I’ll get back to you with the next steps.
          </p>

          {/* Animated line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 h-1 rounded-full bg-black"
          />

          {/* Contact info */}
          <div className="mt-10 space-y-5">

            <a
              href="mailto:work.zikrullah@gmail.com"
              className="group flex items-center gap-4"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-gray-50 transition-all group-hover:bg-black group-hover:text-white">
                <Mail size={18} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Email
                </p>
                <p className="mt-1 text-sm font-medium">
                  work.zikrullah@gmail.com
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-gray-50">
                <MapPin size={18} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium">
                  Hyderabad, India
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-gray-50">
                <Phone size={18} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Availability
                </p>
                <p className="mt-1 text-sm font-medium">
                  Open for selected projects
                </p>
              </div>
            </div>

          </div>

          {/* Bottom statement */}
          <div className="mt-12 rounded-2xl border border-black/10 bg-gray-50 p-5">
            <p className="text-sm leading-6 text-gray-600">
              From websites and web applications to AI-powered products,
              I’m interested in building useful digital experiences.
            </p>
          </div>
        </motion.div>

        {/* ================= RIGHT FORM ================= */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-black/10 bg-gray-50 p-6 sm:p-8 lg:p-10"
        >
          <div className="mb-8">
         

            <h3 className="mt-2 text-2xl font-black sm:text-3xl">
              Let&apos;s build something great.
            </h3>

       
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex min-h-[500px] flex-col items-center justify-center text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-white">
                <CheckCircle2 size={30} />
              </div>

              <h3 className="mt-6 text-2xl font-black">
                Request Sent!
              </h3>

              <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
                Thanks for sharing your project details. I&apos;ll review
                your requirements and get back to you.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-7 rounded-full border border-black px-6 py-3 text-sm font-bold transition hover:bg-black hover:text-white"
              >
                Send another request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name + Email */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Full Name *
                  </label>

                  <input
                    required
                    type="text"
                    name="name"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email Address *
                  </label>

                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5"
                  />
                </div>

              </div>

              {/* Phone + Company */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Company / Organization
                  </label>

                  <input
                    type="text"
                    name="company"
                    placeholder="Company name"
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5"
                  />
                </div>

              </div>

              {/* Project Type */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Project Type *
                </label>

                <select
                  required
                  name="projectType"
                  defaultValue=""
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black/5"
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
                  <label className="mb-2 block text-sm font-semibold">
                    Estimated Budget
                  </label>

                  <select
                    name="budget"
                    defaultValue=""
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black/5"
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
                  <label className="mb-2 block text-sm font-semibold">
                    Expected Timeline
                  </label>

                  <select
                    name="timeline"
                    defaultValue=""
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black/5"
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
                <label className="mb-2 block text-sm font-semibold">
                  Tell Me About Your Project *
                </label>

                <textarea
                  required
                  name="message"
                  rows={6}
                  placeholder="Describe your idea, requirements, features, goals, or anything else you think is important..."
                  className="w-full resize-none rounded-xl border border-black/10 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="cursor-pointer group flex w-full items-center justify-center gap-3 rounded-xl bg-black px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-yellow-500 hover:shadow-xl hover:shadow-orange-500/20"
              >
                Request a Quote

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-center text-xs text-gray-400">
                Your information will only be used to discuss your project.
              </p>

            </form>
          )}
        </motion.div>

      </div>
    </section>
  );
}