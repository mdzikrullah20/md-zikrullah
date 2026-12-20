import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="bg-white px-6 py-20 dark:bg-[#020617]">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-4xl font-bold">Professional Experience</h2>
          <Link href="/resume" className="flex items-center gap-2 font-semibold hover:underline">
            View r&eacute;sum&eacute; <ArrowUpRight size={18} />
          </Link>
        </div>
        <ol className="ml-2 border-l border-slate-300 dark:border-slate-700">
          {experience.map(({ company, role, period, summary, responsibilities }) => (
            <li key={company} className="relative grid gap-2 pb-9 pl-7 sm:grid-cols-[13rem_1fr]">
              <span className="absolute -left-2 top-1.5 size-4 rounded-full bg-[#FFAF00]" />
              <p className="text-sm font-semibold leading-7 text-slate-600 dark:text-slate-300">{period}</p>
              <div>
                <h3 className="text-xl font-bold">{role}</h3>
                <p className="font-medium text-amber-700 dark:text-amber-400">{company}</p>
                <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{summary}</p>
                <details className="mt-2">
                  <summary className="cursor-pointer text-sm font-semibold hover:underline">
                    Responsibilities<span className="sr-only"> at {company}</span>
                  </summary>
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-600 dark:text-slate-300">
                    {responsibilities.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </details>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
