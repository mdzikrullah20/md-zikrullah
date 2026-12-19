'use client';

import { useState } from 'react';
import SpamTrap from './SpamTrap';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Loader2,
} from 'lucide-react';

export default function GetQuote() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setError('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      company: formData.get('company'),
      projectType: formData.get('projectType'),
      budget: formData.get('budget'),
      timeline: formData.get('timeline'),
      message: formData.get('message'),
      website_url: formData.get('website_url'),
    };

    try {
      const response = await fetch('/api/getquote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || 'Failed to send request.'
        );
      }

      form.reset();
      setSubmitted(true);

    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="get-quote"
      className="relative overflow-hidden bg-white px-6 py-24 text-black sm:px-10 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">

        {/* =====================================================
            LEFT SIDE
        ====================================================== */}

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="lg:sticky lg:top-24"
        >

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-6 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-gray-500"
          >
            <Sparkles size={16} />

            Get a Quote
          </motion.div>

          {/* Heading */}
          <h2 className="max-w-xl text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Have a project
            <br />

            <span className="text-gray-400">
              in mind?
            </span>
          </h2>

          {/* Description */}
          <p className="mt-7 max-w-lg text-base leading-7 text-gray-600 sm:text-lg">
            Tell me about your project, idea, or business.
            Share your requirements and I&apos;ll get back to
            you with the next steps.
          </p>

          {/* Animated line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="mt-8 h-1 rounded-full bg-black"
          />

          {/* Contact information */}
          <div className="mt-10 space-y-5">

            {/* Email */}
            <a
              href="mailto:work.zikrullah@gmail.com"
              className="group flex items-center gap-4"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-gray-50 transition-all duration-300 group-hover:bg-black group-hover:text-white">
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

            {/* Location */}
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

            {/* Availability */}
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
              From websites and web applications to AI-powered
              products, I&apos;m interested in building useful
              digital experiences.
            </p>
          </div>

        </motion.div>


        {/* =====================================================
            RIGHT SIDE - FORM
        ====================================================== */}

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-black/10 bg-gray-50 p-6 sm:p-8 lg:p-10"
        >

          {/* Form heading */}
          <div className="mb-8">

            <p className="text-sm font-bold uppercase tracking-wider text-gray-400">
              Project Details
            </p>

            <h3 className="mt-2 text-2xl font-black sm:text-3xl">
              Let&apos;s build something great.
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Fill in the details below. The more information
              you provide, the better I can understand your
              project.
            </p>

          </div>


          {/* =====================================================
              SUCCESS MESSAGE
          ====================================================== */}

          {submitted ? (

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              className="flex min-h-[500px] flex-col items-center justify-center text-center"
            >

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  delay: 0.1,
                }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-white"
              >
                <CheckCircle2 size={30} />
              </motion.div>

              <h3 className="mt-6 text-2xl font-black">
                Request Sent!
              </h3>

              <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
                Thanks for sharing your project details.
                Your request has been sent successfully.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-7 rounded-full border border-black px-6 py-3 text-sm font-bold transition hover:bg-black hover:text-white"
              >
                Send another request
              </button>

            </motion.div>

          ) : (

            /* =====================================================
               FORM
            ====================================================== */

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <SpamTrap />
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

                  <option value="Website">
                    Website
                  </option>

                  <option value="Web Application">
                    Web Application
                  </option>

                  <option value="Mobile Application">
                    Mobile Application
                  </option>

                  <option value="AI / ML Project">
                    AI / ML Project
                  </option>

                  <option value="E-commerce">
                    E-commerce
                  </option>

                  <option value="Portfolio Website">
                    Portfolio Website
                  </option>

                  <option value="API / Backend">
                    API / Backend
                  </option>

                  <option value="Other">
                    Other
                  </option>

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

                    <option>
                      ₹10,000 – ₹25,000
                    </option>

                    <option>
                      ₹25,000 – ₹50,000
                    </option>

                    <option>
                      ₹50,000 – ₹1,00,000
                    </option>

                    <option>
                      ₹1,00,000+
                    </option>

                    <option>
                      Not sure yet
                    </option>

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

                    <option>
                      Less than 2 weeks
                    </option>

                    <option>
                      2 – 4 weeks
                    </option>

                    <option>
                      1 – 2 months
                    </option>

                    <option>
                      2 – 3 months
                    </option>

                    <option>
                      Flexible
                    </option>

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


              {/* Error */}
              {error && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: -10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                  {error}
                </motion.div>
              )}


              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-black px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-orange-500 hover:shadow-xl hover:shadow-orange-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />

                    Sending...
                  </>
                ) : (
                  <>
                    Request a Quote

                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </>
                )}

              </button>


              <p className="text-center text-xs text-gray-400">
                Your information will only be used to discuss
                your project.
              </p>

            </form>

          )}

        </motion.div>

      </div>
    </section>
  );
}
