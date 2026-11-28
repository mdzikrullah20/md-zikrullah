'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
  Printer,
} from 'lucide-react';

export default function ResumePage() {
  const handlePrintA4 = () => {
    window.print();
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-white dark:bg-[#020617] px-3 pb-24 pt-24 text-gray-900 dark:text-white transition-colors duration-300 sm:px-6 lg:px-8 print:bg-white print:p-0 print:text-black">
      <style jsx global>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          body {
            background: #ffffff !important;
            color: #000000 !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          header,
          nav,
          footer,
          .no-print {
            display: none !important;
          }
          .a4-sheet {
            width: 210mm !important;
            min-height: 297mm !important;
            max-width: 210mm !important;
            margin: 0 auto !important;
            padding: 12mm 14mm !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
          }
        }
      `}</style>

{/* Top Action Bar */}
<motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  className="no-print mx-auto mb-6 flex w-full max-w-[210mm] items-center justify-center rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-3.5 shadow-sm sm:p-4 sm:px-6"
>
  <div className="flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
    <a
      href="/MD_Zikrullah_SDE_CV.pdf"
      download="MD_Zikrullah_SDE_CV.pdf"
      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#FFAF00] px-5 text-xs font-semibold text-black shadow-md shadow-amber-500/20 transition hover:bg-amber-400 sm:w-auto sm:text-sm"
    >
      <Download size={16} className="shrink-0" />
      <span>Download PDF</span>
    </a>

    <button
      type="button"
      onClick={handlePrintA4}
      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border-2 border-[#FFAF00] px-5 text-xs font-semibold text-gray-900 dark:text-white transition hover:bg-[#FFAF00]/10 cursor-pointer sm:w-auto sm:text-sm"
    >
      <Printer size={16} className="shrink-0" />
      <span>Save / Print A4</span>
    </button>
  </div>
</motion.div>

      {/* MD & Desktop A4 Sheet */}
      <div className="mx-auto w-full overflow-x-auto md:w-[210mm]">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="a4-sheet w-full md:w-[210mm] md:min-h-[297mm] rounded-md border border-gray-300 bg-white px-5 py-6 md:px-[14mm] md:py-[12mm] text-black shadow-2xl"
        >
          <header className="text-center">
            <h1 className="text-[20px] md:text-[22px] font-extrabold uppercase tracking-wide text-black">
              MD ZIKRULLAH
            </h1>
            <p className="mt-0.5 text-[12px] md:text-[13px] font-semibold text-gray-800">
              Full-Stack Software Engineer
            </p>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-x-1.5 text-[11px] md:text-[11.5px] text-gray-800">
              <a href="mailto:work.zikrullah@gmail.com" className="hover:underline">
                work.zikrullah@gmail.com
              </a>
              <span>|</span>
              <a href="tel:8084872966" className="hover:underline">
                8084872966
              </a>
              <span>|</span>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline print:text-black"
              >
                LinkedIn
              </a>
              <span>|</span>
              <a
                href="https://github.com/mdzikrullah20"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline print:text-black"
              >
                GitHub
              </a>
              <span>|</span>
              <Link
                href="/"
                className="text-blue-700 hover:underline print:text-black"
              >
                Portfolio
              </Link>
            </div>
          </header>

          <section className="mt-3">
            <h2 className="border-b border-black pb-0.5 text-[11px] md:text-[11.5px] font-bold uppercase tracking-wider text-black">
              SUMMARY
            </h2>
            <p className="mt-1 text-[10.5px] md:text-[11px] leading-[1.38] text-gray-900">
              Full-Stack Developer with hands-on experience building web and mobile
              applications using React, Next.js, React Native, Node.js, PHP,
              Python. Skilled in developing and integrating REST APIs, worked with
              Headless CMS, implementing authentication and access control, and
              optimizing application performance and SEO. Adept at collaborating
              cross-functionally to deliver end-to-end product solutions.
            </p>
          </section>

          <section className="mt-3">
            <h2 className="border-b border-black pb-0.5 text-[11px] md:text-[11.5px] font-bold uppercase tracking-wider text-black">
              TECHNICAL SKILLS
            </h2>
            <ul className="mt-1 space-y-0.5 text-[10.5px] md:text-[11px] leading-[1.35] text-gray-900">
              <li>
                <strong className="font-bold text-black">Programming Languages:</strong>{' '}
                JavaScript (ES6+), TypeScript, Python, PHP, HTML5, CSS3
              </li>
              <li>
                <strong className="font-bold text-black">Frontend Development:</strong>{' '}
                React.js, Next.js, React Native, Tailwind CSS, Bootstrap,
                Responsive Web Design, SSR, SSG
              </li>
              <li>
                <strong className="font-bold text-black">Backend Development:</strong>{' '}
                Node.js, Express.js, FastAPI, Django, PHP, CodeIgniter 3
              </li>
              <li>
                <strong className="font-bold text-black">Databases:</strong> MySQL,
                MongoDB
              </li>
              <li>
                <strong className="font-bold text-black">API Development:</strong>{' '}
                RESTful APIs, JWT Authentication, OAuth 2.0, WebSockets
              </li>
              <li>
                <strong className="font-bold text-black">State Management:</strong>{' '}
                Redux Toolkit, React Context API, Zustand
              </li>
              <li>
                <strong className="font-bold text-black">DevOps &amp; CI/CD:</strong>{' '}
                Git, GitHub Actions, Docker, CI/CD Pipelines, Linux, Nginx
              </li>
              <li>
                <strong className="font-bold text-black">Cloud &amp; Deployment:</strong>{' '}
                AWS (EC2, S3), Vercel, Netlify
              </li>
              <li>
                <strong className="font-bold text-black">Testing &amp; Quality:</strong>{' '}
                Jest, React Testing Library, Postman
              </li>
              <li>
                <strong className="font-bold text-black">Tools:</strong> VS Code,
                GitHub, Jira, Figma
              </li>
              <li>
                <strong className="font-bold text-black">
                  Software Engineering Fundamentals:
                </strong>{' '}
                Data Structures, Algorithms, Object-Oriented Programming, DBMS, OS,
                Computer Networks
              </li>
              <li>
                <strong className="font-bold text-black">Development Practices:</strong>{' '}
                Agile, Scrum, Performance Optimization, SEO, Code Splitting, Lazy
                Loading, Cross-Browser Compatibility
              </li>
            </ul>
          </section>

          <section className="mt-3">
            <h2 className="border-b border-black pb-0.5 text-[11px] md:text-[11.5px] font-bold uppercase tracking-wider text-black">
              WORK EXPERIENCE
            </h2>

            <div className="mt-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-1 text-[10.5px] md:text-[11px]">
                <div>
                  <strong className="font-bold text-black">Software Engineer</strong>{' '}
                  <span>— Labtron Equipment Ltd</span>
                </div>
                <span className="font-medium text-gray-800">
                  Jul 13, 2026 - Present
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.5px] md:text-[11px] leading-[1.35] text-gray-900">
                <li>
                  Develop and maintain dynamic web applications using PHP,
                  CodeIgniter 3, MySQL, HTML5, CSS3, JavaScript, and Bootstrap.
                </li>
                <li>
                  Build and optimize dynamic product and category pages using the
                  CodeIgniter 3 MVC framework.
                </li>
                <li>
                  Write and optimize MySQL queries to improve database performance
                  and application efficiency.
                </li>
                <li>
                  Implement SEO best practices, including meta tags, canonical
                  URLs, XML sitemaps, structured data, and semantic HTML.
                </li>
              </ul>
            </div>

            <div className="mt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-1 text-[10.5px] md:text-[11px]">
                <div>
                  <strong className="font-bold text-black">
                    Associate Software Engineer
                  </strong>{' '}
                  <span>— Prastanda Consulting</span>
                </div>
                <span className="font-medium text-gray-800">
                  Mar 2025 - Mar 2026
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.5px] md:text-[11px] leading-[1.35] text-gray-900">
                <li>
                  Engineered responsive web applications using React.js, Next.js,
                  TypeScript, and JavaScript for high-traffic client production
                  sites
                </li>
                <li>
                  Boosted application performance by 30% through lazy loading,
                  code splitting, and reusable component architecture
                </li>
                <li>
                  Elevated SEO visibility by 25% by implementing metadata,
                  structured data, and server-side rendering (SSR) in Next.js
                </li>
                <li>
                  Integrated REST APIs and third-party services, including Google
                  Analytics, for user tracking and reporting
                </li>
                <li>
                  Partnered with cross-functional teams using Git, Jira, and Agile
                  methodologies to ship features on schedule
                </li>
              </ul>
            </div>

            <div className="mt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-1 text-[10.5px] md:text-[11px]">
                <div>
                  <strong className="font-bold text-black">
                    Junior Software Developer Intern
                  </strong>{' '}
                  <span>— LeopardRuns Innovations and Technology</span>
                </div>
                <span className="font-medium text-gray-800">
                  Jan 2025 - Mar 2025
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.5px] md:text-[11px] leading-[1.35] text-gray-900">
                <li>
                  Built responsive user interfaces using React.js, HTML, CSS, and
                  JavaScript
                </li>
                <li>
                  Delivered SEO-friendly web pages, raising website performance
                  and accessibility scores by 20%
                </li>
                <li>
                  Partnered with senior developers to implement new features and
                  resolve production bugs
                </li>
                <li>
                  Gained hands-on experience with Git, code reviews, and Agile
                  development workflows
                </li>
              </ul>
            </div>
          </section>

          <section className="mt-3">
            <h2 className="border-b border-black pb-0.5 text-[11px] md:text-[11.5px] font-bold uppercase tracking-wider text-black">
              PROJECT
            </h2>

            <div className="mt-1.5">
              <strong className="text-[10.5px] md:text-[11px] font-bold text-black">
                MovingPlace.com
              </strong>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.5px] md:text-[11px] leading-[1.35] text-gray-900">
                <li>
                  Accelerated page load speed by 30% using code splitting and
                  optimized rendering
                </li>
                <li>
                  Grew organic search visibility by 25% by integrating Headless CMS
                  APIs and implementing SEO best practices, including metadata,
                  structured data, and semantic HTML
                </li>
              </ul>
            </div>

            <div className="mt-1.5">
              <strong className="text-[10.5px] md:text-[11px] font-bold text-black">
                SecurityPlace.com
              </strong>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.5px] md:text-[11px] leading-[1.35] text-gray-900">
                <li>
                  Reduced server response times by 35% through Next.js Server-Side
                  Rendering (SSR) and optimized content delivery strategies
                </li>
                <li>
                  Cut development effort by 30% by architecting a reusable
                  component library adopted across 32+ pages
                </li>
                <li>
                  Delivered a fully responsive UI following a mobile-first design
                  approach
                </li>
              </ul>
            </div>
          </section>

          <section className="mt-3">
            <h2 className="border-b border-black pb-0.5 text-[11px] md:text-[11.5px] font-bold uppercase tracking-wider text-black">
              EDUCATION
            </h2>
            <div className="mt-1 flex flex-wrap items-baseline justify-between gap-1 text-[10.5px] md:text-[11px] text-gray-900">
              <div>
                <strong className="font-bold text-black">
                  B.Tech in Computer Science
                </strong>{' '}
                <span>— RGPV, Bhopal, India</span>
              </div>
              <span className="font-medium text-gray-800">2023 - 2026</span>
            </div>
          </section>

          <section className="mt-3">
            <h2 className="border-b border-black pb-0.5 text-[11px] md:text-[11.5px] font-bold uppercase tracking-wider text-black">
              CERTIFICATIONS
            </h2>
            <p className="mt-1 text-[10.5px] md:text-[11px] leading-[1.35] text-gray-900">
              <strong className="font-bold text-black">
                Full-Stack Web Development Certificate - Udemy (Dec 2024):
              </strong>{' '}
              React.js, Node.js, Express.js, Tailwind CSS, Bootstrap
            </p>
          </section>
        </motion.article>
      </div>
    </main>
  );
}