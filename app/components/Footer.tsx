import Link from "next/link";
import PortfolioLink from "./PortfolioLink";
import { Github, Linkedin, Twitter, Mail, FileText, ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    icon: <Github className="w-5 h-5" />,
    href: "https://github.com/mdzikrullah20",
    label: "GitHub",
    external: true,
  },
  {
    icon: <Linkedin className="w-5 h-5" />,
    href: "https://www.linkedin.com/in/md-zikrullah/",
    label: "LinkedIn",
    external: true,
  },
  {
    icon: <Twitter className="w-5 h-5" />,
    href: "https://x.com/MdZikru57949319",
    label: "Twitter",
    external: true,
  },
  {
    icon: <Mail className="w-5 h-5" />,
    href: "mailto:work.zikrullah@gmail.com",
    label: "Email",
    external: false,
  },
  {
    icon: <FileText className="w-5 h-5" />,
    href: "/resume",
    label: "Resume",
    external: false,
  },
];

const exploreLinks = [
  { label: "Services", href: "/services" },
  { label: "Journey", href: "/story" },
];

const connectLinks = [
  { label: "Team", href: "/#team" },
  { label: "Résumé", href: "/resume", external: true },
  { label: "Get a quote", href: "/quote" },
];

function Copyright() {
  return (
    <p className="text-center text-xs leading-5 text-gray-500 dark:text-gray-400">
      &copy; {new Date().getFullYear()} Md Zikrullah. All rights reserved.
    </p>
  );
}

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 text-gray-600 transition-colors duration-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-400">
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:pt-12 md:pb-6 lg:px-8">
        <div className="hidden gap-8 md:grid md:grid-cols-12 lg:gap-12">

          {/* Column 1: Personal Branding & Status */}
          <div className="md:col-span-6 space-y-4">
            <div>
              <Link href="/" className="inline-block">
                <h3 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Md Zikrullah
                  <span className="text-amber-500 dark:text-[#FFAF00]">.</span>
                </h3>
              </Link>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                I build accessible web applications with React, Next.js and Node.js.
              </p>
            </div>

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Open to new opportunities & projects
            </div>

            {/* Social Icon Buttons */}
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((link) => {
                const className =
                  "p-2.5 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:border-amber-500/60 hover:text-amber-700 dark:hover:text-[#FFAF00] hover:-translate-y-0.5 transition-all duration-200 shadow-xs";

                return link.href.startsWith("/") ? (
                  <Link key={link.label} href={link.href} aria-label={link.label} className={className}>
                    {link.icon}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    aria-label={link.label}
                    className={className}
                  >
                    {link.icon}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-900 dark:text-white mb-5">
              Explore
            </h4>
            <ul className="space-y-3.5 text-sm">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-gray-900 dark:hover:text-white transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Work & Connect */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-900 dark:text-white mb-5">
              Work &amp; Connect
            </h4>
            <ul className="space-y-3.5 text-sm">
              {connectLinks.map((item) => (
                <li key={item.label}>
                  <PortfolioLink
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-1 hover:text-gray-900 dark:hover:text-white transition-colors duration-150"
                  >
                    <span>{item.label}</span>
                    {item.external && (
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    )}
                  </PortfolioLink>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="md:mt-9 md:border-t md:border-gray-200 md:pt-5 dark:md:border-gray-800">
          <Copyright />
        </div>
      </div>
    </footer>
  );
};

export function MobileFooterMenu({ onNavigate }: { onNavigate: () => void }) {
  const menuLinkClass =
    "block py-1.5 text-sm text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-white";

  return (
    <section className="mt-8 border-t border-gray-200 pt-6 dark:border-gray-800">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-900 dark:text-white">
        From the footer
      </h2>

      <div className="mt-4">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Explore
        </h3>
        {exploreLinks.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            className={menuLinkClass}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div className="mt-4">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Work &amp; Connect
        </h3>
        {connectLinks.map((item) => (
          <PortfolioLink
            key={item.label}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            onClick={onNavigate}
            className={menuLinkClass}
          >
            {item.label}
          </PortfolioLink>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2">
        {socialLinks.map((link) =>
          link.href.startsWith("/") ? (
            <Link
              key={link.label}
              href={link.href}
              aria-label={link.label}
              onClick={onNavigate}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:text-amber-700 dark:border-gray-800 dark:text-gray-300 dark:hover:text-[#FFAF00]"
            >
              {link.icon}
            </Link>
          ) : (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              aria-label={link.label}
              onClick={onNavigate}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:text-amber-700 dark:border-gray-800 dark:text-gray-300 dark:hover:text-[#FFAF00]"
            >
              {link.icon}
            </a>
          ),
        )}
      </div>

      <div className="mt-5">
        <Copyright />
      </div>
    </section>
  );
}

export default Footer;
