"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import EmailFallback from "./EmailFallback";
import SpamTrap from "./SpamTrap";

const fieldClass =
  "mt-1 block w-full rounded-xl border border-[#ffae00b3] bg-gray-50 px-4 py-2.5 text-base font-normal text-gray-900 outline-none transition placeholder:text-gray-500 focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 sm:text-sm dark:bg-gray-900/50 dark:text-white dark:placeholder:text-gray-400";

export default function QuoteForm({ service }: { service?: string }) {
  const prefix = useId();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<Record<string, string> | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    setSending(true);
    setError("");
    setDraft(null);
    const fields = Object.fromEntries(new FormData(form)) as Record<string, string>;
    try {
      const response = await fetch("/api/getquote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        if (response.status === 400) setError(result.message);
        else setDraft(fields);
        return;
      }
      setSubmitted(true);
    } catch {
      setDraft(fields);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex min-h-64 flex-col items-center justify-center text-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFAF00] text-black shadow-md shadow-amber-500/20">
            <CheckCircle2 size={30} />
          </div>

          <h3 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
            Request sent!
          </h3>

          <p className="mt-3 max-w-md text-sm leading-6 text-gray-600 dark:text-gray-400">
            Thank you for sharing your project details.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
              }}
              className="cursor-pointer rounded-full border-2 border-[#FFAF00] px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-[#FFAF00] hover:text-black dark:text-white"
            >
              Send another request
            </button>
          </div>
        </motion.div>
      ) : (
        <form
          onSubmit={handleSubmit}
          onChange={() => {
            setDraft(null);
            setError("");
          }}
          className="space-y-3 text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          <SpamTrap />
          <div>
            <label htmlFor={prefix + "-name"}>Your Name</label>
            <input id={prefix + "-name"} name="name" required autoComplete="name"
              placeholder="Your full name" className={fieldClass} />
          </div>
          <div>
            <label htmlFor={prefix + "-email"}>Your Email</label>
            <input id={prefix + "-email"} name="email" type="email" required autoComplete="email"
              placeholder="you@example.com" className={fieldClass} />
          </div>
          <div>
            <label htmlFor={prefix + "-phone"}>
              Mobile Number <span className="font-normal text-gray-500 dark:text-gray-400">(optional)</span>
            </label>
            <input id={prefix + "-phone"} name="phone" type="tel" autoComplete="tel"
              placeholder="+91 XXXXX XXXXX" className={fieldClass} />
          </div>
          <div>
            <label htmlFor={prefix + "-projectType"}>Project Type</label>
            <select id={prefix + "-projectType"} name="projectType" required defaultValue=""
              className={fieldClass}>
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
          <div>
            <label htmlFor={prefix + "-message"}>Project Details</label>
            <textarea id={prefix + "-message"} name="message" required rows={3}
              defaultValue={service ? "I am interested in " + service + ". " : ""}
              placeholder="What would you like to build?"
              className={fieldClass + " resize-none"} />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FFAF00] px-5 py-3 font-semibold text-black transition hover:bg-[#ffbf33] disabled:cursor-wait disabled:opacity-60"
          >
            <Send size={17} />
            {sending ? "Sending..." : "Request Quote"}
          </button>

          {draft && <EmailFallback fields={draft} />}
          {error && (
            <p role="alert" className="text-center text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
        </form>
      )}
    </>
  );
}
