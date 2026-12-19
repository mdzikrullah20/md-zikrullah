import React, { useEffect, useRef, useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import { CircleAlert, CircleCheck, Send } from "lucide-react";
import EmailFallback from "./EmailFallback";
import SpamTrap from "./SpamTrap";

interface FormData {
  name: string;
  email: string;
  number: string;
  message: string;
}

type SubmitStatus = "" | "success" | "error" | "invalid";

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    number: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("");
  const dialog = useRef<HTMLDialogElement>(null);
  const sent = submitStatus === "success";

  useEffect(() => {
    if (submitStatus) dialog.current?.showModal();
  }, [submitStatus]);

  // Handle text/textarea changes
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = event.target;
    setSubmitStatus("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle number input changes
  const handleNumberChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setSubmitStatus("");
    setFormData((prev) => ({ ...prev, number: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitStatus("");

    try {
      const { number, ...fields } = formData;
      const website_url = new FormData(event.currentTarget).get("website_url");
      const response = await fetch("/api/getquote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, phone: number, kind: "contact", website_url }),
      });
      if (response.status === 400) {
        setSubmitStatus("invalid");
        return;
      }
      if (!response.ok || !(await response.json()).success) throw new Error();
      setSubmitStatus("success");
      setFormData({ name: "", email: "", number: "", message: "" });
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-[#020617] overflow-hidden transition-colors duration-300"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -right-20 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 -left-20 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-blue-500/20 rounded-full blur-3xl"
        />
      </div>

      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f0a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f0a_1px,transparent_1px)] bg-[size:3rem_3rem] sm:bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-20"
        >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 text-gray-900 dark:text-white leading-tight">
            Contact
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Have a project in mind? Let&apos;s create something amazing together.
          </p>
        </motion.div>

        {/* Contact Form */}
        <div className="flex justify-center px-2">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full sm:w-[90%] md:w-[80%] lg:w-[60%]"
          >
            <form onSubmit={handleSubmit} className="relative group">
              <SpamTrap />
              <div className="absolute -inset-0.5 to-blue-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700/50 shadow-lg dark:shadow-none">
                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="M Zikks"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border border-[#ffae00b3] rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                      Your Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="zikks@example.com"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border border-[#ffae00b3] rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 transition-all"
                    />
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label htmlFor="number" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                      Mobile Number
                    </label>
                    <input
                      id="number"
                      name="number"
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={formData.number}
                      onChange={handleNumberChange}
                      maxLength={10}
                      required
                      placeholder="Enter number"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border border-[#ffae00b3] rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="What would you like to build?"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border border-[#ffae00b3] rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 min-h-[150px] transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    className="w-full cursor-pointer px-8 py-4 bg-[#FFAF00] text-black rounded-xl font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#ffbf33]"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-t-transparent rounded-full border-2 border-black"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </motion.button>

                </div>
              </div>
            </form>
            <dialog
              ref={dialog}
              aria-labelledby="contact-result-title"
              onClose={() => setSubmitStatus("")}
              className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-3xl bg-white p-0 text-center text-slate-900 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm dark:bg-slate-900 dark:text-white"
            >
              {submitStatus && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4 break-words p-7"
                >
                  {sent ? (
                    <CircleCheck aria-hidden className="mx-auto size-16 rounded-full bg-emerald-100 p-3 text-emerald-700" />
                  ) : (
                    <CircleAlert aria-hidden className="mx-auto size-16 rounded-full bg-amber-100 p-3 text-amber-700" />
                  )}
                  <h3 id="contact-result-title" className="text-2xl font-bold">
                    {sent ? "Message sent!" : submitStatus === "invalid" ? "Check your details" : "Unable to send"}
                  </h3>
                  {submitStatus === "error" ? (
                    <EmailFallback fields={{ ...formData }} />
                  ) : (
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {sent ? "Thanks for reaching out. I’ll get back to you soon." : "Please complete all required fields and check your email address."}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => dialog.current?.close()}
                    className="w-full cursor-pointer rounded-xl bg-[#FFAF00] py-3 font-semibold text-black hover:bg-[#ffbf33]"
                  >
                    {sent ? "Done" : "Back to form"}
                  </button>
                </motion.div>
              )}
            </dialog>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
