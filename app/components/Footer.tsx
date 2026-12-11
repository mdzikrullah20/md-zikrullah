import Link from "next/link";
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

const portfolioLinks = [
  { label: "Featured Projects", href: "/projects" },
  { label: "Services Offered", href: "/services" },
  { label: "Download Resume", href: "/resume", external: true },
];

const exploreLinks = [
  { label: "Technical Blog", href: "/blog" },
  { label: "Get in Touch", href: "/quote" },
  { label: "My Journey", href: "/story" },
  { label: "Site Colophon", href: "/colophon" },
];

const Footer = () => {
  return (
    <footer className="hidden border-t border-gray-200 bg-gray-50 text-gray-600 transition-colors duration-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-400 md:block">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          
          {/* Column 1: Personal Branding & Status */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <Link href="/" className="inline-block">
                <h3 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Md Zikrullah
                  <span className="text-blue-600 dark:text-blue-400">.</span>
                </h3>
              </Link>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Full-stack developer passionate about crafting interactive, accessible, and scalable web applications using modern technologies.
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
            <div className="pt-2 flex flex-wrap gap-3">
              {socialLinks.map((link) => {
                const className =
                  "p-2.5 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 hover:-translate-y-0.5 transition-all duration-200 shadow-xs";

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

          {/* Column 2: Portfolio Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-900 dark:text-white mb-5">
              Portfolio
            </h4>
            <ul className="space-y-3.5 text-sm">
              {portfolioLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-1 hover:text-gray-900 dark:hover:text-white transition-colors duration-150"
                  >
                    <span>{item.label}</span>
                    {item.external && (
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Explore More */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-900 dark:text-white mb-5">
              Explore More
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

        </div>

        {/* Footer Bottom */}
        <div className="mt-14 pt-8 border-t border-gray-200 dark:border-gray-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 dark:text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} Md Zikrullah. All rights reserved.
          </p>
          <p>
            Crafted with{" "}
            <span className="font-medium text-gray-800 dark:text-gray-200">Next.js</span> &amp;{" "}
            <span className="font-medium text-teal-600 dark:text-teal-400">Tailwind CSS</span>
          </p>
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
          Portfolio
        </h3>
        {portfolioLinks.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            onClick={onNavigate}
            className={menuLinkClass}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div className="mt-4">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Explore more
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

      <div className="mt-5 flex items-center gap-2">
        {socialLinks.map((link) =>
          link.href.startsWith("/") ? (
            <Link
              key={link.label}
              href={link.href}
              aria-label={link.label}
              onClick={onNavigate}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:text-blue-600 dark:border-gray-800 dark:text-gray-300 dark:hover:text-blue-400"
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
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:text-blue-600 dark:border-gray-800 dark:text-gray-300 dark:hover:text-blue-400"
            >
              {link.icon}
            </a>
          ),
        )}
      </div>

      <p className="mt-5 text-xs leading-5 text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} Md Zikrullah. All rights reserved.
      </p>
    </section>
  );
}

export default Footer;