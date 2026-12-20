import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const roles = [
  {
    title: "Software Engineer",
    company: "Labtron Equipment Ltd",
    period: "Jul 2026 – Present",
    summary: "I build product and category pages with PHP and CodeIgniter, optimize MySQL queries, and improve technical SEO.",
  },
  {
    title: "Associate Software Engineer",
    company: "Prastanda Consulting",
    period: "Mar 2025 – Mar 2026",
    summary: "I built responsive client websites with React, Next.js and TypeScript, and integrated REST APIs and analytics.",
  },
  {
    title: "Junior Software Developer Intern",
    company: "LeopardRuns Innovations and Technology",
    period: "Jan 2025 – Mar 2025",
    summary: "I developed responsive React interfaces and worked with senior developers to improve accessibility and fix bugs.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-white px-6 py-20 dark:bg-[#020617]">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-4xl font-bold">Experience</h2>
          <Link href="/resume" className="flex items-center gap-2 font-semibold hover:underline">
            View r&eacute;sum&eacute; <ArrowUpRight size={18} />
          </Link>
        </div>
        <ol className="ml-2 border-l border-slate-300 dark:border-slate-700">
          {roles.map(({ company, title, period, summary }) => (
            <li key={company} className="relative grid gap-2 pb-9 pl-7 sm:grid-cols-[13rem_1fr]">
              <span className="absolute -left-2 top-1.5 size-4 rounded-full bg-[#FFAF00]" />
              <p className="text-sm font-semibold leading-7 text-slate-600 dark:text-slate-300">{period}</p>
              <div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="font-medium text-amber-700 dark:text-amber-400">{company}</p>
                <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
