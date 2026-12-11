'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Edit3,
  Image as ImageIcon,
  Layers,
  ListOrdered,
  Lock,
  LogOut,
  Plus,
  Quote,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';

export interface StoryChapter {
  id: string;
  chapterNumber: string;
  title: string;
  description: string;
  storyPoints: string[];
  image?: string;
  quote?: string;
  authorName: string;
}

const AUTHOR_NAME = 'Md Zikrullah';
const ADMIN_PASSCODE = 'my-private-code-123';
const STORAGE_KEY = 'zikrullah_book_chapters_v1';
const ADMIN_SESSION_KEY = 'zikrullah_book_admin_v1';

const INITIAL_CHAPTERS: StoryChapter[] = [
  {
    id: 'ch-1',
    chapterNumber: 'Chapter 01',
    title: 'Early Roots & First Curiosity',
    description:
      'How my story started with simple everyday values, quiet observation, and curiosity about how things work.',
    storyPoints: [
      'Grew up learning patience, discipline, and respecting every small step forward.',
      'Loved observing how objects and systems work instead of taking things for granted.',
      'Turned early curiosity into a habit of learning on my own.',
    ],
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85',
    quote: 'Every book begins with a single page—and every journey with quiet curiosity.',
    authorName: AUTHOR_NAME,
  },
  {
    id: 'ch-2',
    chapterNumber: 'Chapter 02',
    title: 'Stepping Into Code & Computer Science',
    description:
      'Writing my first lines of HTML, CSS, and JavaScript and building a foundation in Computer Science.',
    storyPoints: [
      'Started experimenting with web pages and seeing instant visual results in the browser.',
      'Studied Computer Science at RGPV Bhopal while building real projects alongside coursework.',
      'Learned how to debug, structure logic, and break big problems into small steps.',
    ],
    image:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=85',
    quote: 'Writing code that solves a real problem feels different from just reading about it.',
    authorName: AUTHOR_NAME,
  },
  {
    id: 'ch-3',
    chapterNumber: 'Chapter 03',
    title: 'Full-Stack Engineering in Hyderabad',
    description:
      'Building production web applications, modern UIs, and scalable backends across real teams and products.',
    storyPoints: [
      'Worked across React.js, Next.js, TypeScript, Node.js, PHP, CodeIgniter 3, MySQL, and MongoDB.',
      'Focused on performance, clean component architecture, SEO, and smooth user experiences.',
      'Built practical tools, storefronts, and interactive assistants from concept to deployment.',
    ],
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85',
    quote: 'Good software is fast, clear, and dependable when real users depend on it.',
    authorName: AUTHOR_NAME,
  },
  {
    id: 'ch-4',
    chapterNumber: 'Chapter 04',
    title: 'Discipline, Craft & What Comes Next',
    description:
      'Staying consistent every day, sharpening design and engineering craft, and writing the next chapters.',
    storyPoints: [
      'Prioritise daily consistency over temporary bursts of motivation.',
      'Combine clean engineering with thoughtful UI/UX and sharp visual storytelling.',
      'Keep exploring new ideas, shipping better work, and growing step by step.',
    ],
    image:
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=85',
    quote: 'Still becoming. Always building the next page.',
    authorName: AUTHOR_NAME,
  },
];

const pageFlipVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 110 : -110,
    rotateY: direction >= 0 ? -22 : 22,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    rotateY: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -110 : 110,
    rotateY: direction >= 0 ? 22 : -22,
    opacity: 0,
    scale: 0.98,
    transition: {
      duration: 0.42,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  }),
};

export default function BookStoryReader() {
  const [chapters, setChapters] = useState<StoryChapter[]>(INITIAL_CHAPTERS);
  // 0 = Book Index / Table of Contents, 1..N = Chapter Pages
  const [activeSpread, setActiveSpread] = useState<number>(0);
  const [flipDirection, setFlipDirection] = useState<number>(1);

  // Admin state
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState('');

  // Chapter Editor state (Add & Edit)
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [chapterLabel, setChapterLabel] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [pointsText, setPointsText] = useState('');
  const [image, setImage] = useState('');
  const [quote, setQuote] = useState('');
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setChapters(parsed);
        }
      }
      if (sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true') {
        setIsAdmin(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a' && !isAdmin) {
        e.preventDefault();
        setIsLoginOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAdmin]);

  const totalSpreads = chapters.length; // Spread 0 = Index, Spread 1..totalSpreads = Chapters

  const goToSpread = (target: number) => {
    if (target < 0 || target > totalSpreads) return;
    setFlipDirection(target >= activeSpread ? 1 : -1);
    setActiveSpread(target);
  };

  const persistChapters = (next: StoryChapter[]) => {
    setChapters(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === ADMIN_PASSCODE) {
      setIsAdmin(true);
      setIsLoginOpen(false);
      setPasscode('');
      setLoginError('');
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } catch {
        // ignore
      }
    } else {
      setLoginError('Wrong admin passcode.');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setIsEditorOpen(false);
    setEditingId(null);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const openAddChapter = () => {
    if (!isAdmin) return;
    const nextNum = String(chapters.length + 1).padStart(2, '0');
    setEditingId(null);
    setChapterLabel(`Chapter ${nextNum}`);
    setTitle('');
    setDescription('');
    setPointsText('');
    setImage('');
    setQuote('');
    setIsEditorOpen(true);
  };

  const openEditChapter = (ch: StoryChapter) => {
    if (!isAdmin) return;
    setEditingId(ch.id);
    setChapterLabel(ch.chapterNumber);
    setTitle(ch.title);
    setDescription(ch.description);
    setPointsText(ch.storyPoints.join('\n'));
    setImage(ch.image || '');
    setQuote(ch.quote || '');
    setIsEditorOpen(true);
  };

  const handleDeleteChapter = (id: string) => {
    if (!isAdmin) return;
    if (!window.confirm('Delete this chapter from the book?')) return;
    const filtered = chapters.filter((c) => c.id !== id);
    persistChapters(filtered);
    if (activeSpread > filtered.length) {
      setActiveSpread(Math.max(0, filtered.length));
    }
  };

  const handleSaveChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || !title.trim() || !description.trim()) return;

    const points = pointsText
      .split(/\n|•/)
      .map((pt) => pt.replace(/^[-*•\d.)\s]+/, '').trim())
      .filter(Boolean);

    const finalPoints =
      points.length > 0 ? points : [description.trim()];

    if (editingId) {
      const updated = chapters.map((c) =>
        c.id === editingId
          ? {
              ...c,
              chapterNumber:
                chapterLabel.trim() || c.chapterNumber,
              title: title.trim(),
              description: description.trim(),
              storyPoints: finalPoints,
              image: image.trim() || undefined,
              quote: quote.trim() || undefined,
            }
          : c
      );
      persistChapters(updated);
      setIsEditorOpen(false);
      setEditingId(null);
      return;
    }

    const nextIdx = chapters.length + 1;
    const newChapter: StoryChapter = {
      id: `ch-${Date.now()}`,
      chapterNumber:
        chapterLabel.trim() || `Chapter ${String(nextIdx).padStart(2, '0')}`,
      title: title.trim(),
      description: description.trim(),
      storyPoints: finalPoints,
      image: image.trim() || undefined,
      quote: quote.trim() || undefined,
      authorName: AUTHOR_NAME,
    };

    const updated = [...chapters, newChapter];
    persistChapters(updated);
    setIsEditorOpen(false);
    setFlipDirection(1);
    setActiveSpread(updated.length);
  };

  const handleCopyJson = () => {
    navigator.clipboard?.writeText(JSON.stringify(chapters, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  const currentChapter =
    activeSpread > 0 ? chapters[activeSpread - 1] || null : null;

  return (
    <section
      id="story"
      className="min-h-screen w-full bg-[#F6F6EF] text-[#000000] py-10 sm:py-16 px-4 sm:px-8 lg:px-12 selection:bg-[#FF6600] selection:text-white"
    >
      <div className="mx-auto max-w-5xl">
        {/* Top Book Bar + Admin Button */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-black/15 bg-[#F3E6D5] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center bg-[#FF6600] font-mono text-xs font-bold text-white">
              B
            </span>
            <div>
              <p className="text-sm font-bold text-black leading-none">
                {AUTHOR_NAME} — Story Book
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-black/60">
                {activeSpread === 0
                  ? 'Contents Page'
                  : `Page ${activeSpread} of ${totalSpreads}`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => goToSpread(0)}
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                activeSpread === 0
                  ? 'border-[#FF6600] bg-[#FF6600] text-white'
                  : 'border-black/15 bg-[#F6F6EF] text-black hover:border-[#FF6600]'
              }`}
            >
              <ListOrdered size={13} />
              <span>Contents</span>
            </button>

            {isAdmin ? (
              <>
                <span className="inline-flex items-center gap-1 bg-emerald-600/15 px-2.5 py-1.5 font-mono text-[11px] font-bold text-emerald-700">
                  <ShieldCheck size={13} />
                  <span>ADMIN</span>
                </span>
                <button
                  type="button"
                  onClick={openAddChapter}
                  className="inline-flex items-center gap-1 bg-[#FF6600] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-black transition cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Add Chapter</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex items-center gap-1 border border-black/20 bg-[#F3E6D5] px-3 py-1.5 text-xs font-semibold text-black hover:border-[#FF6600] cursor-pointer"
                >
                  {copiedJson ? (
                    <>
                      <Check size={13} className="text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Export JSON</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 border border-black/20 px-2.5 py-1.5 text-xs font-semibold text-black/75 hover:border-red-600 hover:text-red-600 cursor-pointer"
                >
                  <LogOut size={13} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setIsLoginOpen(true)}
                aria-label="Admin"
                className="inline-flex items-center gap-1.5 border border-black/20 bg-[#F3E6D5] px-3 py-1.5 text-xs font-semibold text-black hover:border-[#FF6600] hover:text-[#FF6600] transition cursor-pointer"
              >
                <Lock size={12} />
                <span>Admin</span>
              </button>
            )}
          </div>
        </div>

        {/* 3D Book Page Stage */}
        <div
          style={{ perspective: '1800px' }}
          className="relative"
        >
          <AnimatePresence mode="wait" custom={flipDirection}>
            {activeSpread === 0 ? (
              /* ==============================================================
                 PAGE 0: BOOK TABLE OF CONTENTS (ALL CHAPTER NAMES)
              ============================================================== */
              <motion.div
                key="contents-page"
                custom={flipDirection}
                variants={pageFlipVariants}
                initial="enter"
                animate="center"
                exit="exit"
                style={{ transformStyle: 'preserve-3d' }}
                className="border border-black/20 bg-[#F3E6D5] shadow-[10px_10px_0px_0px_rgba(0,0,0,0.08)]"
              >
                {/* Book Spine Accent */}
                <div className="h-2 w-full bg-[#FF6600]" />

                <div className="p-6 sm:p-10 lg:p-12">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/15 pb-6">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF6600]">
                        TABLE OF CONTENTS
                      </p>
                      <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-black">
                        My Life Story
                      </h1>
                      <p className="mt-1.5 text-sm text-black/70">
                        Select any chapter below to flip directly to that page, or
                        turn pages in order.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => goToSpread(1)}
                      disabled={chapters.length === 0}
                      className="inline-flex items-center gap-2 self-start sm:self-auto bg-[#FF6600] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-black transition disabled:opacity-40 cursor-pointer"
                    >
                      <BookOpen size={14} />
                      <span>Start Reading</span>
                      <ChevronRight size={15} />
                    </button>
                  </div>

                  {/* All Chapters List */}
                  <div className="mt-6 divide-y divide-black/10 border border-black/10 bg-[#F6F6EF]">
                    {chapters.map((ch, idx) => {
                      const pageNum = idx + 1;
                      return (
                        <div
                          key={ch.id}
                          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 transition-colors hover:bg-[#F3E6D5]"
                        >
                          <button
                            type="button"
                            onClick={() => goToSpread(pageNum)}
                            className="flex-1 text-left cursor-pointer"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="bg-[#FF6600] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                                {ch.chapterNumber}
                              </span>
                              <span className="font-mono text-xs text-black/55">
                                Page {pageNum}
                              </span>
                            </div>

                            <h2 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-black group-hover:text-[#FF6600] transition-colors">
                              {ch.title}
                            </h2>

                            <p className="mt-1 text-xs sm:text-sm text-black/70 line-clamp-2">
                              {ch.description}
                            </p>
                          </button>

                          <div className="flex items-center gap-2 self-end sm:self-center">
                            {isAdmin && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => openEditChapter(ch)}
                                  title="Edit chapter"
                                  className="inline-flex items-center gap-1 border border-black/20 bg-[#F3E6D5] px-2.5 py-1.5 text-xs font-semibold text-black hover:border-[#FF6600] hover:text-[#FF6600] cursor-pointer"
                                >
                                  <Edit3 size={12} />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteChapter(ch.id)}
                                  title="Delete chapter"
                                  className="inline-flex items-center gap-1 border border-black/20 bg-[#F3E6D5] px-2.5 py-1.5 text-xs font-semibold text-black hover:border-red-600 hover:text-red-600 cursor-pointer"
                                >
                                  <Trash2 size={12} />
                                  <span>Delete</span>
                                </button>
                              </>
                            )}

                            <button
                              type="button"
                              onClick={() => goToSpread(pageNum)}
                              className="inline-flex items-center gap-1 border border-black/20 bg-[#F3E6D5] px-3 py-1.5 font-mono text-xs font-bold text-black group-hover:border-[#FF6600] group-hover:bg-[#FF6600] group-hover:text-white transition cursor-pointer"
                            >
                              <span>P.{pageNum}</span>
                              <ChevronRight size={14} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom Page Footer */}
                  <div className="mt-8 flex items-center justify-between border-t border-black/15 pt-4 font-mono text-xs text-black/65">
                    <span>{AUTHOR_NAME}</span>
                    <span className="font-bold text-black">
                      Contents • {totalSpreads} Chapters
                    </span>
                    <button
                      type="button"
                      onClick={() => goToSpread(1)}
                      disabled={totalSpreads === 0}
                      className="inline-flex items-center gap-1 font-bold text-[#FF6600] hover:text-black disabled:opacity-40 cursor-pointer"
                    >
                      <span>Next Page</span>
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* ==============================================================
                 CHAPTER PAGES (1..N): TITLE, IMAGE, DESCRIPTION, STORY POINTS
              ============================================================== */
              currentChapter && (
                <motion.div
                  key={currentChapter.id}
                  custom={flipDirection}
                  variants={pageFlipVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  style={{ transformStyle: 'preserve-3d' }}
                  className="border border-black/20 bg-[#F3E6D5] shadow-[10px_10px_0px_0px_rgba(0,0,0,0.08)]"
                >
                  {/* Top Book Accent Bar */}
                  <div className="h-2 w-full bg-[#FF6600]" />

                  <div className="p-6 sm:p-10 lg:p-12">
                    {/* Chapter Header + Admin Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-5">
                      <div>
                        <span className="inline-block bg-[#FF6600] px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-white">
                          {currentChapter.chapterNumber}
                        </span>
                        <h1 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-black leading-tight">
                          {currentChapter.title}
                        </h1>
                      </div>

                      {isAdmin && (
                        <div className="flex items-center gap-2 self-start">
                          <button
                            type="button"
                            onClick={() => openEditChapter(currentChapter)}
                            className="inline-flex items-center gap-1 border border-black/20 bg-[#F6F6EF] px-3 py-1.5 text-xs font-semibold text-black hover:border-[#FF6600] hover:text-[#FF6600] cursor-pointer"
                          >
                            <Edit3 size={13} />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteChapter(currentChapter.id)}
                            className="inline-flex items-center gap-1 border border-black/20 bg-[#F6F6EF] px-3 py-1.5 text-xs font-semibold text-black hover:border-red-600 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 size={13} />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Page Body: Description + Story Points + Image */}
                    <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div
                        className={
                          currentChapter.image
                            ? 'lg:col-span-7 space-y-6'
                            : 'lg:col-span-12 space-y-6'
                        }
                      >
                        {/* Description */}
                        <div>
                          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF6600]">
                            DESCRIPTION
                          </p>
                          <p className="mt-2 text-base sm:text-lg leading-relaxed text-black/85">
                            {currentChapter.description}
                          </p>
                        </div>

                        {/* Story Points */}
                        <div className="border border-black/15 bg-[#F6F6EF] p-5 sm:p-6">
                          <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-black">
                            <Layers size={14} className="text-[#FF6600]" />
                            <span>STORY POINTS</span>
                          </div>

                          <ul className="mt-4 space-y-3">
                            {currentChapter.storyPoints.map((pt, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-black"
                              >
                                <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center bg-[#FF6600] font-mono text-[11px] font-bold text-white">
                                  {idx + 1}
                                </span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Optional Quote */}
                        {currentChapter.quote && (
                          <blockquote className="flex items-start gap-3 border-l-4 border-[#FF6600] bg-[#F6F6EF]/70 p-4 font-serif text-lg sm:text-xl italic text-black">
                            <Quote
                              size={18}
                              className="mt-1 shrink-0 text-[#FF6600]"
                            />
                            <span>“{currentChapter.quote}”</span>
                          </blockquote>
                        )}
                      </div>

                      {/* Chapter Image */}
                      {currentChapter.image && (
                        <div className="lg:col-span-5">
                          <div className="border border-black/15 bg-[#F6F6EF] p-2.5 shadow-[5px_5px_0px_0px_#FF6600]">
                            <div className="overflow-hidden bg-black/5">
                              <img
                                src={currentChapter.image}
                                alt={currentChapter.title}
                                className="aspect-[4/3] lg:aspect-[4/5] w-full object-cover"
                              />
                            </div>
                            <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-black/60">
                              <span>{currentChapter.chapterNumber}</span>
                              <span>PAGE {activeSpread}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Bottom Page Number & Flip Controls */}
                    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/15 pt-5">
                      <button
                        type="button"
                        onClick={() => goToSpread(activeSpread - 1)}
                        className="inline-flex items-center gap-1.5 border border-black/20 bg-[#F6F6EF] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:border-[#FF6600] hover:bg-[#FF6600] hover:text-white transition cursor-pointer"
                      >
                        <ChevronLeft size={15} />
                        <span>
                          {activeSpread === 1 ? 'Contents' : 'Previous Page'}
                        </span>
                      </button>

                      {/* Bottom Page Number */}
                      <div className="text-center">
                        <p className="font-mono text-xs sm:text-sm font-bold text-black">
                          — Page {activeSpread} of {totalSpreads} —
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-black/55">
                          {currentChapter.authorName}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => goToSpread(activeSpread + 1)}
                        disabled={activeSpread >= totalSpreads}
                        className="inline-flex items-center gap-1.5 bg-[#FF6600] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-black transition disabled:opacity-35 cursor-pointer"
                      >
                        <span>Next Page</span>
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>

        {/* Quick Page Dots Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => goToSpread(0)}
            className={`px-3 py-1 font-mono text-xs font-bold border transition cursor-pointer ${
              activeSpread === 0
                ? 'border-[#FF6600] bg-[#FF6600] text-white'
                : 'border-black/15 bg-[#F3E6D5] text-black hover:border-[#FF6600]'
            }`}
          >
            TOC
          </button>
          {chapters.map((ch, idx) => {
            const p = idx + 1;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => goToSpread(p)}
                className={`h-7 min-w-[28px] px-2 font-mono text-xs font-bold border transition cursor-pointer ${
                  activeSpread === p
                    ? 'border-[#FF6600] bg-[#FF6600] text-white'
                    : 'border-black/15 bg-[#F3E6D5] text-black hover:border-[#FF6600]'
                }`}
              >
                {p}
              </button>
            );
          })}
        </div>
      </div>

      {/* Admin Passcode Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4">
          <div className="relative w-full max-w-sm border border-black/20 bg-[#F6F6EF] p-6 shadow-[8px_8px_0px_0px_#FF6600]">
            <button
              type="button"
              onClick={() => {
                setIsLoginOpen(false);
                setLoginError('');
                setPasscode('');
              }}
              aria-label="Close admin login"
              className="absolute right-4 top-4 p-1.5 text-black/70 hover:text-black cursor-pointer"
            >
              <X size={16} />
            </button>

            <div className="inline-flex h-10 w-10 items-center justify-center bg-[#FF6600] text-white">
              <Lock size={18} />
            </div>

            <h3 className="mt-3 font-serif text-2xl font-semibold text-black">
              Admin Login
            </h3>
            <p className="mt-1 text-xs text-black/70">
              Enter passcode to add, edit, or delete chapters.
            </p>

            <form onSubmit={handleLogin} className="mt-4 space-y-3">
              <input
                type="password"
                required
                autoFocus
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  if (loginError) setLoginError('');
                }}
                placeholder="Enter passcode..."
                className="w-full border border-black/25 bg-[#F3E6D5] px-3.5 py-2.5 text-sm text-black outline-none focus:border-[#FF6600]"
              />
              {loginError && (
                <p className="text-xs font-semibold text-red-600">
                  {loginError}
                </p>
              )}
              <button
                type="submit"
                className="w-full bg-[#FF6600] py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-black transition cursor-pointer"
              >
                Unlock Book Editor
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Admin Add / Edit Chapter Modal */}
      {isAdmin && isEditorOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-black/20 bg-[#F6F6EF] p-6 sm:p-8 shadow-[8px_8px_0px_0px_#FF6600]">
            <button
              type="button"
              onClick={() => {
                setIsEditorOpen(false);
                setEditingId(null);
              }}
              aria-label="Close chapter editor"
              className="absolute right-5 top-5 p-1.5 text-black/70 hover:text-black cursor-pointer"
            >
              <X size={18} />
            </button>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-black">
              {editingId ? 'Edit Chapter' : 'Add New Chapter'}
            </h3>
            <p className="mt-1 text-xs text-black/70">
              Write each story point on a new line.
            </p>

            <form onSubmit={handleSaveChapter} className="mt-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs font-bold uppercase text-black mb-1.5">
                    Chapter Tag
                  </label>
                  <input
                    type="text"
                    value={chapterLabel}
                    onChange={(e) => setChapterLabel(e.target.value)}
                    placeholder="Chapter 05"
                    className="w-full border border-black/25 bg-[#F3E6D5] px-3.5 py-2.5 text-sm text-black outline-none focus:border-[#FF6600]"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1 font-mono text-xs font-bold uppercase text-black mb-1.5">
                    <ImageIcon size={12} className="text-[#FF6600]" />
                    <span>Image URL (optional)</span>
                  </label>
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="/images/chapter.jpg or https://..."
                    className="w-full border border-black/25 bg-[#F3E6D5] px-3.5 py-2.5 text-sm text-black outline-none focus:border-[#FF6600]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs font-bold uppercase text-black mb-1.5">
                  Chapter Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter chapter title..."
                  className="w-full border border-black/25 bg-[#F3E6D5] px-3.5 py-2.5 text-sm text-black outline-none focus:border-[#FF6600]"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-bold uppercase text-black mb-1.5">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write a clear summary of this chapter..."
                  className="w-full border border-black/25 bg-[#F3E6D5] px-3.5 py-2.5 text-sm text-black outline-none focus:border-[#FF6600]"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-bold uppercase text-black mb-1.5">
                  Story Points (one point per line)
                </label>
                <textarea
                  rows={5}
                  value={pointsText}
                  onChange={(e) => setPointsText(e.target.value)}
                  placeholder={
                    'First key moment or lesson\nSecond key event\nThird takeaway'
                  }
                  className="w-full border border-black/25 bg-[#F3E6D5] px-3.5 py-2.5 text-sm text-black outline-none focus:border-[#FF6600]"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-bold uppercase text-black mb-1.5">
                  Quote (optional)
                </label>
                <input
                  type="text"
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="A memorable quote for this chapter..."
                  className="w-full border border-black/25 bg-[#F3E6D5] px-3.5 py-2.5 text-sm text-black outline-none focus:border-[#FF6600]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditorOpen(false);
                    setEditingId(null);
                  }}
                  className="border border-black/25 bg-[#F3E6D5] px-4 py-2 text-xs font-bold uppercase text-black cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#FF6600] px-5 py-2 text-xs font-bold uppercase text-white hover:bg-black transition cursor-pointer"
                >
                  {editingId ? 'Save Chapter' : 'Publish Chapter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}