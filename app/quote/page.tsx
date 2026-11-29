
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  MapPin,
  Phone,
} from "lucide-react";

const WHATSAPP_NUMBER = "918084872966";

interface QuotePayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  projectType?: string;
  budget?: string;
  timeline?: string;
  message?: string;
}

function buildWhatsAppUrl(data: QuotePayload) {
  const lines = [
    "Hi Zikrullah, I would like to discuss a project:",
    data.name ? `Name: ${data.name}` : "",
    data.email ? `Email: ${data.email}` : "",
    data.phone ? `Phone: ${data.phone}` : "",
    data.company ? `Company: ${data.company}` : "",
    data.projectType ? `Project Type: ${data.projectType}` : "",
    data.budget ? `Budget: ${data.budget}` : "",
    data.timeline ? `Timeline: ${data.timeline}` : "",
    data.message ? `Details: ${data.message}` : "",
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export default function GetQuote() {
  const [submitted, setSubmitted] = useState(false);
  const [lastQuote, setLastQuote] = useState<QuotePayload | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(
      formData.entries()
    ) as QuotePayload;

    const whatsappUrl = buildWhatsAppUrl(payload);

    // Open WhatsApp directly from the form submit interaction
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setLastQuote(payload);
    setSubmitted(true);
    form.reset();
  };

  const quickWhatsAppHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Zikrullah, I would like to discuss a project."
  )}`;

  return (
    <section
      id="get-quote"
      className="relative overflow-hidden bg-white px-6 py-24 text-gray-900 transition-colors duration-300 dark:bg-[#020617] dark:text-white sm:px-10 lg:px-16"
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#FFAF00]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="lg:sticky lg:top-24"
        >
          {/* Heading */}
          <h3 className="max-w-xl text-[40px] font-bold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-4xl">
            Have a project{" "}
            <span className="text-amber-600 dark:text-[#FFAF00]">
              in mind?
            </span>
          </h3>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 dark:text-gray-400 sm:text-lg">
            Tell me about your project, idea, or business. Share your
            requirements and I&apos;ll get back to you with the next steps.
          </p>

          {/* Accent Line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 h-1 rounded-full bg-[#FFAF00]"
          />

          {/* Contact Info */}
          <div className="mt-10 space-y-5">
            {/* WhatsApp */}
            <a
              href={quickWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-amber-600 transition-all group-hover:border-[#FFAF00] group-hover:bg-[#FFAF00] group-hover:text-black dark:border-slate-800 dark:bg-[#0B1120] dark:text-[#FFAF00]">
                <MessageCircle size={18} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  WhatsApp
                </p>
                <p className="mt-1 text-sm font-medium text-gray-900 transition-colors group-hover:text-amber-600 dark:text-white dark:group-hover:text-[#FFAF00]">
                  +91 80848 72966
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-amber-600 dark:border-slate-800 dark:bg-[#0B1120] dark:text-[#FFAF00]">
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

            {/* Availability */}
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-amber-600 dark:border-slate-800 dark:bg-[#0B1120] dark:text-[#FFAF00]">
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

          {/* Bottom Statement */}
          <div className="mt-12 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0B1120]">
            <p className="text-sm leading-6 text-gray-600 dark:text-slate-300">
              From websites and web applications to AI-powered products,
              I&apos;m interested in building useful digital experiences.
            </p>
          </div>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1120] dark:shadow-2xl dark:shadow-black/50 sm:p-8 lg:p-10"
        >
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Let&apos;s build something{" "}
              <span className="text-amber-600 dark:text-[#FFAF00]">
                great.
              </span>
            </h3>

            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              Fill out the form and send your project details directly
              through WhatsApp.
            </p>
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
                Ready to Send!
              </h3>

              <p className="mt-3 max-w-md text-sm leading-6 text-gray-600 dark:text-gray-400">
                WhatsApp has been opened with your project details.
                Please press Send in WhatsApp to complete your request.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={
                    lastQuote
                      ? buildWhatsAppUrl(lastQuote)
                      : quickWhatsAppHref
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-500/20 transition hover:bg-emerald-600"
                >
                  <MessageCircle size={17} />
                  Send via WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setLastQuote(null);
                  }}
                  className="cursor-pointer rounded-full border-2 border-[#FFAF00] px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-[#FFAF00] hover:text-black dark:text-white"
                >
                  Send another request
                </button>
              </div>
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
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 dark:border-slate-700/80 dark:bg-[#020617] dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-800 dark:text-slate-200">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 dark:border-slate-700/80 dark:bg-[#020617] dark:text-white"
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
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 dark:border-slate-700/80 dark:bg-[#020617] dark:text-white"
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
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 dark:border-slate-700/80 dark:bg-[#020617] dark:text-white"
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
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 dark:border-slate-700/80 dark:bg-[#020617] dark:text-white"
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
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 dark:border-slate-700/80 dark:bg-[#020617] dark:text-white"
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
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 dark:border-slate-700/80 dark:bg-[#020617] dark:text-white"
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

              {/* Project Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800 dark:text-slate-200">
                  Tell Me About Your Project *
                </label>
                <textarea
                  required
                  name="message"
                  rows={6}
                  placeholder="Describe your idea, requirements, features, goals, or anything else you think is important..."
                  className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 dark:border-slate-700/80 dark:bg-[#020617] dark:text-white"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#FFAF00] px-6 py-4 text-sm font-semibold text-black shadow-md shadow-amber-500/20 transition-all duration-300 hover:bg-amber-400"
              >
                Send via WhatsApp
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-center text-xs text-gray-500 dark:text-gray-400">
                Your project details will open in WhatsApp. You must
                press Send in WhatsApp to submit your request.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
