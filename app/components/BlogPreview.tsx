import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "../data/blogPosts";

export default function BlogPreview() {
  return (
    <section id="blog" className="bg-white px-6 py-20 dark:bg-[#0F172A]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-4xl font-bold">Blog</h2>
          <Link href="/blog" className="flex items-center gap-2 font-semibold hover:underline">
            View all posts <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {BLOG_POSTS.slice(0, 3).map(({ id, icon: Icon, date, title, excerpt }) => (
            <article key={id} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700">
              <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
                <Icon className="text-amber-600 dark:text-amber-400" />
                {date}
              </div>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
