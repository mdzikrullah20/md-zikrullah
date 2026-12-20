"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Home,
  User,
  Briefcase,
  Code,
  Layers,
  BookOpen,
  Sun,
  Moon,
  Lock,
  Mail,
} from 'lucide-react';
import QuoteForm from './QuoteForm';
import { quoteEvent, requestQuote } from './PortfolioLink';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from './ThemeContextType';
import { MobileFooterMenu } from './Footer';

const navLinks = [
  { name: 'Home', href: '#home', icon: <Home className="w-4 h-4" /> },
  { name: 'About', href: '#about', icon: <User className="w-4 h-4" /> },
  { name: 'Experience', href: '#experience', icon: <Layers className="w-4 h-4" /> },
  { name: 'Skills', href: '#skills', icon: <Code className="w-4 h-4" /> },
  { name: 'Projects', href: '#projects', icon: <Briefcase className="w-4 h-4" /> },
  { name: 'Blog', href: '/blog', icon: <BookOpen className="w-4 h-4" /> },
  { name: 'Contact', href: '/contact', icon: <Mail className="w-4 h-4" /> },
];

function ThemeToggle() {
  const { isDarkMode, toggleTheme } = useTheme();
  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle theme"
      className={`p-2.5 transition-all duration-300 cursor-pointer`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDarkMode ? (
          <motion.div
            key="sun-icon"
            initial={{ scale: 0.5, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.5, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="flex items-center justify-center"
          >
            <Sun className="w-5 h-5 fill-amber-400/20" />
          </motion.div>
        ) : (
          <motion.div
            key="moon-icon"
            initial={{ scale: 0.5, rotate: 90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.5, rotate: -90, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="flex items-center justify-center"
          >
            <Moon className="w-5 h-5 fill-indigo-600/20" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function Navbar() {
  const [quoteService, setQuoteService] = useState<string | null>(null);
  const quoteDialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const openQuote = () => {
    if (isOpen) menuButton.current?.focus();
    requestQuote();
  };

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { isDarkMode } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const isLinkActive = (href: string) => {
    if (pathname === '/' && !href.startsWith('#')) return href === '/' + activeSection;
    if (!href.startsWith('#')) {
      return pathname === href || pathname.startsWith(`${href}/`);
    }
    return pathname === '/' ? activeSection === href.slice(1) : pathname === '/' + href.slice(1);
  };

  useEffect(() => {
    const showQuote = (event?: Event) => {
      setIsOpen(false);
      setQuoteService(event instanceof CustomEvent ? event.detail ?? "" : "");
      quoteDialog.current?.showModal();
    };
    const checkHash = () => {
      if (window.location.hash !== "#quote") return;
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      showQuote();
    };

    window.addEventListener(quoteEvent, showQuote);
    window.addEventListener("hashchange", checkHash);
    checkHash();
    return () => {
      window.removeEventListener(quoteEvent, showQuote);
      window.removeEventListener("hashchange", checkHash);
    };
  }, [pathname]);

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (pathname !== '/') return;

      for (const link of navLinks) {
        const section = link.href.slice(1);
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Navigate to route or scroll to section on home page
  const scrollToSection = (href: string) => {
    setIsOpen(false);

    if (!href.startsWith('#')) {
      router.push(href);
      return;
    }

    if (pathname === '/') {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      router.push(`/${href}`);
    }
  };

  const openAdminLogin = () => {
    setIsOpen(false);
    router.push('/story/admin');
  };

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  return (
    <>
      <dialog
        ref={quoteDialog}
        aria-labelledby="quote-title"
        onClose={() => setQuoteService(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-gray-200 bg-white text-gray-900 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800 dark:text-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="p-5 sm:p-7">
          <div className="mb-5">
            <div className="flex items-center justify-between gap-3">
              <h2 id="quote-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
                Get a Quote
              </h2>
              <button
                type="button"
                aria-label="Close quote form"
                onClick={() => quoteDialog.current?.close()}
                className="cursor-pointer rounded-full bg-gray-100 p-2 text-gray-600 transition hover:bg-gray-200 dark:bg-gray-900/60 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                <X size={20} />
              </button>
            </div>
            <p className="mt-1 text-sm leading-5 text-gray-600 dark:text-gray-400">
              Tell me what you need. I&apos;ll reply by email with an estimate.
            </p>
          </div>
          {quoteService !== null && <QuoteForm service={quoteService} />}
        </div>
      </dialog>

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? isDarkMode
              ? 'bg-gray-900/95 backdrop-blur-xl shadow-lg shadow-purple-500/5'
              : 'bg-white/95 backdrop-blur-xl shadow-lg shadow-gray-300/40'
            : isDarkMode
              ? 'bg-gray-900/95 backdrop-blur-xl'
              : 'bg-white/95 backdrop-blur-xl shadow-lg shadow-gray-300/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-shrink-0"
            >
              <Link
                href="/"
                className={`text-xl md:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
              >
                Portfolio
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link, index) => {
                const active = isLinkActive(link.href);
                return (
                  <motion.button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    whileHover={{ y: -2 }}
                    className={`relative px-3 xl:px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg cursor-pointer ${
                      active
                        ? isDarkMode
                          ? 'text-white'
                          : 'text-gray-900'
                        : isDarkMode
                          ? 'text-gray-300 hover:bg-gray-800/50 hover:text-yellow-400'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-purple-600'
                    }`}
                  >
                    {link.name}

                    {/* Active indicator */}
                    {active && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute bottom-0 inset-x-3 h-0.5 rounded-full bg-amber-500"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}

                    {/* Hover effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-purple-500/0 to-blue-500/0 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300 border-2"
                      whileHover={{
                        background:
                          'linear-gradient(to right, rgba(168, 85, 247, 0.1), rgba(59, 130, 246, 0.1))',
                      }}
                    />
                  </motion.button>
                );
              })}
            </div>

            {/* Right Side - CTA & Theme Toggle */}
            <div className="hidden lg:flex items-center gap-4">
              <ThemeToggle />

              <motion.button
                onClick={openQuote}
                aria-haspopup="dialog"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative px-6 py-2.5 cursor-pointer border-2 border-orange-500 text-sm font-semibold rounded-full overflow-hidden group hover:bg-yellow-600 hover:border-none ${
                  isDarkMode ? 'text-white' : 'text-gray-900 border-gray-300'
                }`}
              >
                <span className="relative z-10">Let&apos;s Talk</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </div>

            {/* Mobile: Theme Toggle + Menu Button */}
            <div className="lg:hidden flex items-center gap-3">
              <ThemeToggle />
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 transition-colors rounded-lg ${
                  isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
                ref={menuButton}
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-6 h-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed top-0 right-0 bottom-0 w-[280px] sm:w-[320px] backdrop-blur-xl shadow-2xl z-50 lg:hidden overflow-y-auto border-l ${
                isDarkMode
                  ? 'bg-gray-900/98 border-gray-800/50'
                  : 'bg-white/98 border-gray-200'
              }`}
            >
              <div className="flex flex-col h-full">
                <div
                  className={`flex items-center justify-between p-6 border-b ${
                    isDarkMode ? 'border-gray-800/50' : 'border-gray-200'
                  }`}
                >
                  <span
                    className={`text-xl font-stretch-extra-condensed ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    Menu
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(false)}
                    className={`p-2 transition-colors rounded-lg ${
                      isDarkMode
                        ? 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                <div className="flex-1 px-6 py-8">
                  <div className="space-y-2">
                    {navLinks.map((link, index) => {
                      const active = isLinkActive(link.href);
                      return (
                        <motion.button
                          key={link.name}
                          onClick={() => scrollToSection(link.href)}
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.08, duration: 0.3 }}
                          whileTap={{ scale: 0.95 }}
                          className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 cursor-pointer ${
                            active
                              ? isDarkMode
                                ? 'bg-gradient-to-r text-white'
                                : 'bg-gradient-to-r text-gray-900 bg-gray-100'
                              : isDarkMode
                                ? 'text-gray-300 hover:bg-gray-800/50 hover:text-yellow-400'
                                : 'text-gray-600 hover:bg-gray-100 hover:text-purple-600'
                          }`}
                        >
                          <span className={active ? 'text-gray-400' : 'text-gray-500'}>
                            {link.icon}
                          </span>
                          <span className="font-medium">{link.name}</span>

                          {active && <motion.div layoutId="mobileActive" />}
                        </motion.button>
                      );
                    })}
                    {pathname === '/story' && (
                      <motion.button
                        type="button"
                        onClick={openAdminLogin}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: navLinks.length * 0.08, duration: 0.3 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${
                          isDarkMode
                            ? 'text-gray-300 hover:bg-gray-800/50 hover:text-yellow-400'
                            : 'text-gray-600 hover:bg-gray-100 hover:text-purple-600'
                        }`}
                      >
                        <span className="text-gray-500">
                          <Lock className="w-4 h-4" />
                        </span>
                        <span className="font-medium">Admin</span>
                      </motion.button>
                    )}
                  </div>

                  <motion.button
                    onClick={openQuote}
                    aria-haspopup="dialog"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full mt-8 px-6 py-2 font-semibold rounded-xl shadow-lg cursor-pointer ${
                      isDarkMode ? 'text-white bg-gray-800' : 'text-gray-900 bg-gray-100'
                    }`}
                  >
                    Let&apos;s Talk
                  </motion.button>
                </div>

                <div className="px-6 pb-6">
                  <MobileFooterMenu onNavigate={() => setIsOpen(false)} />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
