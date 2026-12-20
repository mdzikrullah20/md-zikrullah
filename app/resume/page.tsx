'use client';

import { Printer } from 'lucide-react';
import Link from 'next/link';
import { experience } from '../data/experience';

const skills = {
  Frontend: 'React.js, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS',
  Backend: 'Node.js, Express.js, PHP, CodeIgniter 3, Python, FastAPI',
  'AI & Integration': 'Generative AI, LLM APIs, AI Integration, Prompt Engineering',
  Database: 'MySQL, MongoDB, SQL',
  'API Development': 'RESTful APIs, API Integration, JSON',
  'Tools & Workflow': 'Git, GitHub, Postman, VS Code, Agile Workflow',
  'Design & Development':
    'UI/UX Design, Responsive Design, Component-Based Architecture, Performance Optimization, Technical SEO',
};

const projects = [
  {
    name: 'MovingPlace.com',
    contributions: [
      'Improved page load speed by 30% through code splitting and rendering optimizations.',
      'Increased organic search visibility by 25% by integrating headless CMS APIs and adding metadata, structured data, and semantic HTML.',
    ],
  },
  {
    name: 'SecurityPlace.com',
    contributions: [
      'Reduced server response times by 35% with Next.js server-side rendering and content delivery optimizations.',
      'Built a reusable component library for 32+ pages, reducing development effort by 30%.',
      'Designed responsive layouts for mobile screens first, then adapted them for larger displays.',
    ],
  },
];

const heading = 'mb-2 border-b border-slate-400 pb-1 text-sm font-bold uppercase tracking-wider text-slate-950 print:break-after-avoid';
const link = 'text-blue-800 underline-offset-2 hover:underline print:text-black';

export default function ResumePage() {
  return (
    <div className="bg-slate-100 px-3 pb-16 pt-24 dark:bg-[#020617] sm:px-6 print:bg-white print:p-0">
      <style jsx global>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 13mm 15mm;
          }
          body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
          }
          body > div:has(> main .resume-sheet) > :not(main) {
            display: none !important;
          }
          .resume-sheet {
            font-family: Arial, sans-serif;
            font-size: 10pt;
            line-height: 1.35;
          }
          .resume-sheet li {
            break-inside: avoid;
          }
        }
      `}</style>

      <div className="mx-auto mb-5 flex max-w-[210mm] justify-end print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FFAF00] px-5 py-2.5 text-sm font-semibold text-black hover:bg-amber-400"
        >
          <Printer size={16} aria-hidden="true" />
          Print or save as PDF
        </button>
      </div>

      <article className="resume-sheet mx-auto max-w-[210mm] space-y-5 rounded-md bg-white px-5 py-8 text-sm leading-relaxed text-slate-800 shadow-lg sm:px-12 sm:py-12 print:max-w-none print:space-y-3 print:rounded-none print:p-0 print:text-black print:shadow-none">
        <header className="text-center">
          <h1 className="text-2xl font-extrabold uppercase tracking-wide text-slate-950">
            Md Zikrullah
          </h1>
          <p className="font-semibold">Full-Stack Software Engineer</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[0.95em]">
            <span>Hyderabad, India</span>
            <a href="mailto:work.zikrullah@gmail.com" className={link}>work.zikrullah@gmail.com</a>
            <a href="tel:8084872966" className={link}>8084872966</a>
            <a href="https://www.linkedin.com/in/md-zikrullah/" className={link}>LinkedIn</a>
            <a href="https://github.com/mdzikrullah20" className={link}>GitHub</a>
            <Link href="/" className={link}>Portfolio</Link>
          </div>
        </header>

        <section>
          <h2 className={heading}>Summary</h2>
          <p>
            Full-stack software engineer building responsive web applications with React.js,
            Next.js, and TypeScript. At Labtron Equipment Ltd, I build product catalogs,
            develop REST APIs with PHP and Python, and optimize MySQL queries and Core Web Vitals.
            My AI work focuses on integrating language models into web applications, including
            retrieval-augmented generation (RAG) and task-specific AI agents.
          </p>
        </section>

        <section className="print:break-inside-avoid">
          <h2 className={heading}>Technical Skills</h2>
          <dl className="space-y-1">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <dt className="inline font-bold">{category}:</dt>{' '}
                <dd className="inline">{items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className={heading}>Experience</h2>
          {experience.map(({ company, role, period, responsibilities }) => (
            <div key={company} className="mt-3 first-of-type:mt-0 print:break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h3><strong>{role}</strong> &mdash; {company}</h3>
                <span className="whitespace-nowrap text-[0.95em] font-medium">{period}</span>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-5 print:space-y-0.5">
                {responsibilities.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2 className={heading}>Projects</h2>
          {projects.map(({ name, contributions }) => (
            <div key={name} className="mt-3 first-of-type:mt-0 print:break-inside-avoid">
              <h3 className="font-bold">{name}</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5 print:space-y-0.5">
                {contributions.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section className="print:break-inside-avoid">
          <h2 className={heading}>Education</h2>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <p><strong>B.Tech in Computer Science</strong> &mdash; RGPV, Bhopal, India</p>
            <span>2023 &ndash; 2026</span>
          </div>
        </section>

        <section className="print:break-inside-avoid">
          <h2 className={heading}>Certifications</h2>
          <p><strong>Full-Stack Web Development Certificate</strong> &mdash; Udemy, Dec 2024</p>
          <p>React.js, Node.js, Express.js, Tailwind CSS, Bootstrap</p>
        </section>
      </article>
    </div>
  );
}
