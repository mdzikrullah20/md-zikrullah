import Link from "next/link";
import { ArrowUpRight, FileText, Github, Linkedin, Mail, Twitter } from "lucide-react";
import PortfolioLink from "./PortfolioLink";

const email = "work.zikrullah@gmail.com";

const profiles = [
  { label: "GitHub", href: "https://github.com/mdzikrullah20", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/md-zikrullah/", icon: Linkedin },
  { label: "X (Twitter)", href: "https://x.com/MdZikru57949319", icon: Twitter },
];

const portfolio = [
  { label: "About me", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/contact" },
];

const explore = [
  { label: "Services", href: "/services" },
  { label: "My journey", href: "/story" },
  { label: "Team", href: "/#team" },
  { label: "Blog", href: "/blog" },
  { label: "Site colophon", href: "/colophon" },
];

const linkStyle =
  "inline-flex min-h-10 items-center gap-2 text-sm transition-colors hover:text-amber-800 dark:hover:text-[#FFAF00]";

type NavigationProps = { onNavigate?: () => void };

function Profiles({ onNavigate }: NavigationProps) {
  return (
    <div className="flex gap-2">
      {profiles.map(({ label, href, icon: Icon }) => (
        <a
          key={href}
          href={href}
          aria-label={label}
          title={label}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          className="grid size-11 place-items-center rounded-full border border-slate-300 text-slate-700 transition-colors hover:border-amber-500 hover:bg-amber-100 hover:text-slate-950 dark:border-slate-700 dark:text-slate-200 dark:hover:border-amber-400 dark:hover:bg-amber-400/10 dark:hover:text-amber-400"
        >
          <Icon size={19} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

function EmailLink({ onNavigate }: NavigationProps) {
  return (
    <a href={`mailto:${email}`} className={linkStyle} onClick={onNavigate}>
      <Mail size={16} aria-hidden="true" />
      {email}
    </a>
  );
}

function Actions({ onNavigate }: NavigationProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <PortfolioLink
        href="/quote"
        onClick={onNavigate}
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FFAF00] px-4 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
      >
        Get a quote <ArrowUpRight size={17} aria-hidden="true" />
      </PortfolioLink>
      <Link
        href="/resume"
        onClick={onNavigate}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 px-4 text-sm font-semibold text-slate-900 transition-colors hover:border-amber-500 dark:border-slate-700 dark:text-white dark:hover:border-amber-400"
      >
        <FileText size={16} aria-hidden="true" /> R&eacute;sum&eacute;
      </Link>
    </div>
  );
}

function LinkGroup({ title, links, onNavigate }: NavigationProps & {
  title: string;
  links: typeof explore;
}) {
  return (
    <div>
      <h2 className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-slate-950 dark:text-white">
        {title}
      </h2>
      <ul>
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} onClick={onNavigate} className={linkStyle}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-[#020617] dark:text-slate-300 print:hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-9 py-10 md:grid-cols-2 md:gap-6 md:py-14">
          <div>
            <p className="mb-3 flex items-center gap-2 text-xs font-medium text-emerald-800 dark:text-emerald-400">
              <span aria-hidden="true" className="size-2 rounded-full bg-emerald-500" />
              Open to new opportunities and projects
            </p>
            <Link href="/" className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white lg:text-4xl">
              Md Zikrullah<span className="text-[#FFAF00]">.</span>
            </Link>
            <p className="mt-2 text-sm">Full-Stack Software Engineer in Hyderabad, India</p>
            <div className="mb-4 mt-1">
              <EmailLink />
            </div>
            <Actions />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-5 md:pl-6 lg:pl-16">
            <LinkGroup title="Portfolio" links={portfolio} />
            <LinkGroup title="Explore" links={explore} />
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-200 py-6 sm:flex-row-reverse sm:items-center sm:justify-between sm:pr-24 dark:border-slate-800">
          <Profiles />
          <p className="pr-16 text-xs leading-5 sm:pr-0">
            &copy; {new Date().getFullYear()} Md Zikrullah. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function MobileFooterMenu({ onNavigate }: Required<NavigationProps>) {
  return (
    <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-slate-600 dark:border-slate-800 dark:text-slate-300">
      <LinkGroup title="Explore" links={explore.filter(item => item.href !== "/blog")} onNavigate={onNavigate} />
      <Actions onNavigate={onNavigate} />
      <EmailLink onNavigate={onNavigate} />
      <Profiles onNavigate={onNavigate} />
    </div>
  );
}
