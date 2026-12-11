'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { Bookmark, Volume2, VolumeX, X } from 'lucide-react';
import Link from 'next/link';
import { AutobiographyChapter } from '@/app/data/autobiographyChapters';
import {
  AutobiographyBookContent,
  createDefaultBookContent,
  loadBookContent,
} from '@/app/data/autobiographyStorage';
import BookCover from './BookCover';
import BookPage from '../autobiography/BookPage';
import TableOfContents from './TableOfContents';
import TimelinePage from './TimelinePage';
import ChapterDivider from './ChapterDivider';
import ChapterPage from './ChapterPage';
import PhotoPage from './PhotoPage';
import QuotePage from './QuotePage';
import ClosingPage from './ClosingPage';
import ReadingProgress from './ReadingProgress';

interface FlipBookHandle {
  pageFlip: () => {
    flip: (pageNum: number) => void;
    getCurrentPageIndex: () => number;
    getPageCount: () => number;
  };
}

export default function BookShell() {
  const [book, setBook] = useState<AutobiographyBookContent>(createDefaultBookContent);
  const [storageError, setStorageError] = useState('');
  const { chapters, metadata, parts, timeline } = book;
  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [bookmarkedPage, setBookmarkedPage] = useState<number | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [bookDimensions, setBookDimensions] = useState({
    width: 520,
    height: 680,
    usePortrait: false,
  });

  const flipBookRef = useRef<FlipBookHandle | null>(null);

  useEffect(() => {
    let isActive = true;
    void Promise.resolve()
      .then(loadBookContent)
      .then((savedBook) => {
        if (isActive) setBook(savedBook);
      })
      .catch((error: unknown) => {
        if (isActive) {
          setStorageError(
            error instanceof Error
              ? error.message
              : 'Saved book data could not be loaded.',
          );
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      if (w < 768) {
        setBookDimensions({
          width: Math.min(w - 28, 420),
          height: Math.min(Math.round(window.innerHeight * 0.78), 620),
          usePortrait: true,
        });
      } else if (w < 1100) {
        setBookDimensions({
          width: 390,
          height: 540,
          usePortrait: false,
        });
      } else {
        setBookDimensions({
          width: 520,
          height: 670,
          usePortrait: false,
        });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const playSoftPageSound = useCallback(() => {
    if (!soundEnabled || typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const bufferSize = ctx.sampleRate * 0.06;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1400;

      const gain = ctx.createGain();
      gain.gain.value = 0.08;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
    } catch {
      // ignore audio context restrictions
    }
  }, [soundEnabled]);

  const handleOpenBook = () => {
    setIsOpening(true);
    setTimeout(() => {
      setIsOpen(true);
      setIsOpening(false);
    }, 520);
  };

  const handleCloseBook = useCallback(() => {
    setIsOpen(false);
    setIsOpening(false);
  }, []);

  const jumpToPage = useCallback((targetIndex: number) => {
    flipBookRef.current?.pageFlip()?.flip(targetIndex);
  }, []);

  // Keyboard Left/Right arrow & Escape support
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseBook();
      } else if (e.key === 'ArrowRight') {
        const api = flipBookRef.current?.pageFlip();
        if (api) {
          const next = Math.min(api.getPageCount() - 1, api.getCurrentPageIndex() + 1);
          api.flip(next);
        }
      } else if (e.key === 'ArrowLeft') {
        const api = flipBookRef.current?.pageFlip();
        if (api) {
          const prev = Math.max(0, api.getCurrentPageIndex() - 1);
          api.flip(prev);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleCloseBook]);

  // Build ordered page descriptors & map chapter IDs to their page indices
  const { pages, chapterPageMap } = useMemo(() => {
    type PageItem =
      | { kind: 'opening' }
      | { kind: 'copyright' }
      | { kind: 'dedication' }
      | { kind: 'toc'; chapterIds: string[]; pageIndex: number }
      | { kind: 'timeline'; start: number; end: number; pageIndex: number }
      | { kind: 'divider'; partId: string }
      | { kind: 'chapter'; chapter: AutobiographyChapter }
      | { kind: 'photo'; chapter: AutobiographyChapter }
      | { kind: 'quote'; chapter: AutobiographyChapter }
      | { kind: 'closing' };

    const list: PageItem[] = [
      { kind: 'opening' },
      { kind: 'copyright' },
      { kind: 'dedication' },
    ];

    const contentsPageSize = 10;
    if (chapters.length === 0) {
      list.push({ kind: 'toc', chapterIds: [], pageIndex: 0 });
    } else {
      for (let start = 0; start < chapters.length; start += contentsPageSize) {
        list.push({
          kind: 'toc',
          chapterIds: chapters
            .slice(start, start + contentsPageSize)
            .map((chapter) => chapter.id),
          pageIndex: Math.floor(start / contentsPageSize),
        });
      }
    }

    const timelinePageSize = 4;
    if (timeline.length === 0) {
      list.push({ kind: 'timeline', start: 0, end: 0, pageIndex: 0 });
    } else {
      for (let start = 0; start < timeline.length; start += timelinePageSize) {
        list.push({
          kind: 'timeline',
          start,
          end: Math.min(start + timelinePageSize, timeline.length),
          pageIndex: Math.floor(start / timelinePageSize),
        });
      }
    }

    const pageMap: Record<string, number> = {};
    const emittedPartIds = new Set<string>();

    for (const ch of chapters) {
      if (!emittedPartIds.has(ch.partId)) {
        emittedPartIds.add(ch.partId);
        list.push({ kind: 'divider', partId: ch.partId });
      }
      pageMap[ch.id] = list.length;
      list.push({ kind: 'chapter', chapter: ch });
      list.push({ kind: 'photo', chapter: ch });
      if (ch.number % 5 === 0) {
        list.push({ kind: 'quote', chapter: ch });
      }
    }

    list.push({ kind: 'closing' });

    return { pages: list, chapterPageMap: pageMap };
  }, [chapters, timeline]);

  if (!isOpen) {
    return (
      <section
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 20%, rgba(200, 162, 90, 0.14), transparent 60%), linear-gradient(180deg, #efe9dd 0%, #e4dccb 100%)',
        }}
        className="min-h-screen w-full flex flex-col justify-center py-8"
      >
        <div className="mx-auto flex w-full max-w-5xl justify-end px-4">
          <Link
            href="/story/admin"
            className="rounded-full border border-[#8c7a65]/45 bg-[#faf6ee]/80 px-4 py-2 font-sans text-xs font-medium uppercase tracking-[0.12em] text-[#4f4237] transition hover:border-[#8a6834] hover:text-[#8a6834]"
          >
            Manage book
          </Link>
        </div>
        {storageError && (
          <p role="alert" className="mx-auto mt-3 max-w-2xl px-4 text-center text-sm text-red-800">
            Saved book data could not be loaded: {storageError}
          </p>
        )}
        <BookCover
          onOpen={handleOpenBook}
          isOpening={isOpening}
          metadata={metadata}
        />
      </section>
    );
  }

  return (
    <section
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 15%, rgba(200, 162, 90, 0.12), transparent 60%), linear-gradient(180deg, #ebe4d5 0%, #dfd6c3 100%)',
      }}
      className="min-h-screen w-full flex flex-col justify-between px-3 py-6 sm:px-6 lg:px-10 text-[#1c1917]"
    >
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 pb-4 font-sans text-xs text-[#4f4237]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setBookmarkedPage(currentPageIndex)}
            className="inline-flex items-center gap-1.5 border border-[#8c7a65]/40 bg-[#faf6ee]/80 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] hover:border-[#8a6834] cursor-pointer"
          >
            <Bookmark size={13} className="text-[#8a6834]" />
            <span>
              {bookmarkedPage !== null
                ? `Bookmark: p.${bookmarkedPage + 1}`
                : 'Bookmark Page'}
            </span>
          </button>

          {bookmarkedPage !== null && (
            <button
              type="button"
              onClick={() => jumpToPage(bookmarkedPage)}
              className="underline underline-offset-4 text-[11px] text-[#8a6834] hover:text-[#1c1917] cursor-pointer"
            >
              Go to bookmark
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            aria-label="Toggle page sound"
            className="inline-flex items-center gap-1.5 border border-[#8c7a65]/40 bg-[#faf6ee]/80 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] hover:border-[#8a6834] cursor-pointer"
          >
            {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
            <span className="hidden sm:inline">
              {soundEnabled ? 'Sound On' : 'Sound Off'}
            </span>
          </button>

          <Link
            href="/story/admin"
            className="inline-flex items-center gap-1.5 border border-[#8c7a65]/40 bg-[#faf6ee]/80 px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] hover:border-[#8a6834]"
          >
            Manage
          </Link>

          <button
            type="button"
            onClick={handleCloseBook}
            aria-label="Close book"
            className="inline-flex items-center gap-1.5 border border-[#8c7a65]/40 bg-[#faf6ee]/80 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] hover:border-[#8a6834] cursor-pointer"
          >
            <X size={13} />
            <span>Close</span>
          </button>
        </div>
      </div>

      {/* Realistic 3D PageFlip Book Stage (Drag or Swipe to Turn Pages) */}
      <div className="my-auto flex w-full items-center justify-center overflow-x-clip py-2">
        <div className="shadow-[0_26px_65px_-15px_rgba(28,25,23,0.45)]">
          <HTMLFlipBook
            key={`${bookDimensions.width}x${bookDimensions.height}-${bookDimensions.usePortrait}`}
            ref={flipBookRef}
            width={bookDimensions.width}
            height={bookDimensions.height}
            size="fixed"
            minWidth={280}
            maxWidth={600}
            minHeight={420}
            maxHeight={760}
            drawShadow={true}
            flippingTime={750}
            usePortrait={bookDimensions.usePortrait}
            startZIndex={0}
            autoSize={false}
            maxShadowOpacity={0.45}
            showCover={true}
            mobileScrollSupport={false}
            clickEventForward={true}
            useMouseEvents={true}
            swipeDistance={30}
            showPageCorners={true}
            disableFlipByClick={false}
            className="autobiography-flipbook"
            style={{}}
            startPage={Math.min(currentPageIndex, pages.length - 1)}
            onFlip={(e: { data: number }) => {
              setCurrentPageIndex(e.data);
              playSoftPageSound();
            }}
          >
            {pages.map((p, idx) => {
              const pageNum = idx + 1;
              const isLeft = idx % 2 === 0;

              if (p.kind === 'opening') {
                return (
                  <BookPage
                    key={`p-${idx}`}
                    pageNumber={pageNum}
                    totalPages={pages.length}
                    isLeft={isLeft}
                  >
                    <div className="flex h-full flex-col justify-center text-center space-y-5 px-2">
                      <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#8a6834]">
                        An Interactive Digital Autobiography
                      </p>
                      <h1
                        style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
                        className="text-3xl sm:text-3xl font-normal leading-tight text-[#1c1917]"
                      >
                        {metadata.title}
                      </h1>
                      <p className="font-sans text-xs sm:text-sm text-[#4f4237] max-w-xs mx-auto leading-relaxed">
                        {metadata.subtitle}
                      </p>
                      <div className="mx-auto h-[1px] w-16 bg-[#8a6834]/50" />
                      <p
                        style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
                        className="text-xl italic text-[#3b2f25]"
                      >
                        {metadata.author}
                      </p>
                      <p className="pt-4 font-sans text-[10px] uppercase tracking-[0.22em] text-[#6e5f51]">
                        Drag corner or swipe to turn pages
                      </p>
                    </div>
                  </BookPage>
                );
              }

              if (p.kind === 'copyright') {
                return (
                  <BookPage
                    key={`p-${idx}`}
                    pageNumber={pageNum}
                    totalPages={pages.length}
                    isLeft={isLeft}
                  >
                    <div className="flex h-full flex-col justify-between py-3 space-y-5 font-sans text-xs leading-relaxed text-[#4f4237]">
                      <div className="space-y-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8a6834]">
                          Author’s Note &amp; Colophon
                        </p>
                        <p>
                          Written and curated by{' '}
                          <strong className="font-semibold text-[#1c1917]">
                            {metadata.author}
                          </strong>{' '}
                          ({metadata.locationNote}).
                        </p>
                        <p>
                          {metadata.colophon}
                        </p>
                        <p>Use the book studio to update this memoir’s content.</p>
                      </div>

                      <div className="border-t border-[#8c7a65]/25 pt-3 text-[11px] text-[#6e5f51]">
                        <p>{metadata.imageCredit}</p>
                        <p className="mt-1">© {metadata.author}. All rights reserved.</p>
                      </div>
                    </div>
                  </BookPage>
                );
              }

              if (p.kind === 'dedication') {
                return (
                  <BookPage
                    key={`p-${idx}`}
                    pageNumber={pageNum}
                    totalPages={pages.length}
                    isLeft={isLeft}
                  >
                    <div className="flex h-full flex-col items-center justify-center text-center px-4">
                      <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#8a6834]">
                        Dedication
                      </p>
                      <p
                        style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
                        className="mt-5 text-xl sm:text-2xl italic leading-relaxed text-[#26211d]"
                      >
                        {metadata.dedication}
                      </p>
                    </div>
                  </BookPage>
                );
              }

              if (p.kind === 'toc') {
                const contentsChapters = chapters.filter((chapter) =>
                  p.chapterIds.includes(chapter.id),
                );
                const partIds = new Set(
                  contentsChapters.map((chapter) => chapter.partId),
                );
                const contentsParts = parts.filter((part) =>
                  partIds.has(part.id),
                );
                return (
                  <BookPage
                    key={`p-${idx}`}
                    pageNumber={pageNum}
                    totalPages={pages.length}
                    runningHeader={
                      contentsParts.map((part) => part.roman).join(' / ') ||
                      'CONTENTS'
                    }
                    isLeft={isLeft}
                  >
                    <TableOfContents
                      chapters={contentsChapters}
                      parts={contentsParts}
                      chapterPageMap={chapterPageMap}
                      onSelectChapter={jumpToPage}
                      title={
                        p.pageIndex > 0
                          ? 'Chapters & Parts — Continued'
                          : undefined
                      }
                    />
                  </BookPage>
                );
              }

              if (p.kind === 'timeline') {
                return (
                  <BookPage
                    key={`p-${idx}`}
                    pageNumber={pageNum}
                    totalPages={pages.length}
                    isLeft={isLeft}
                  >
                    <TimelinePage
                      milestones={timeline.slice(p.start, p.end)}
                      title={`${metadata.timelineTitle}${
                        p.pageIndex > 0 ? ' — Continued' : ''
                      }`}
                    />
                  </BookPage>
                );
              }

              if (p.kind === 'divider') {
                const part =
                  parts.find((bp) => bp.id === p.partId) || parts[0];
                return (
                  <BookPage
                    key={`p-${idx}`}
                    pageNumber={pageNum}
                    totalPages={pages.length}
                    runningHeader={part.roman}
                    isLeft={isLeft}
                  >
                    <ChapterDivider part={part} />
                  </BookPage>
                );
              }

              if (p.kind === 'chapter') {
                return (
                  <BookPage
                    key={`p-${idx}`}
                    pageNumber={pageNum}
                    totalPages={pages.length}
                    runningHeader={p.chapter.partLabel}
                    isLeft={isLeft}
                  >
                    <ChapterPage
                      chapter={p.chapter}
                    />
                  </BookPage>
                );
              }

              if (p.kind === 'photo') {
                const partChapters = chapters.filter(
                  (chapter) => chapter.partId === p.chapter.partId,
                );
                const chapterIndex = partChapters.findIndex(
                  (chapter) => chapter.id === p.chapter.id,
                );
                const relatedChapters = [
                  ...partChapters.slice(chapterIndex),
                  ...partChapters.slice(0, chapterIndex),
                ];
                const otherChapters = chapters.filter(
                  (chapter) => chapter.partId !== p.chapter.partId,
                );
                const galleryImages = [...relatedChapters, ...otherChapters]
                  .filter((chapter) => chapter.imageUrl.trim())
                  .slice(0, 4)
                  .map((chapter) => ({
                    src: chapter.imageUrl,
                    alt: chapter.imageAlt,
                  }));

                return (
                  <BookPage
                    key={`p-${idx}`}
                    pageNumber={pageNum}
                    totalPages={pages.length}
                    runningHeader={`Chapter ${String(p.chapter.number).padStart(2, '0')} — ${p.chapter.title}`}
                    isLeft={isLeft}
                  >
                    <PhotoPage
                      images={galleryImages}
                      caption={p.chapter.imageCaption}
                      timeframe={p.chapter.timeframe}
                      context={p.chapter.hook}
                    />
                  </BookPage>
                );
              }

              if (p.kind === 'quote') {
                return (
                  <BookPage
                    key={`p-${idx}`}
                    pageNumber={pageNum}
                    totalPages={pages.length}
                    runningHeader={p.chapter.partLabel}
                    isLeft={isLeft}
                  >
                    <QuotePage
                      quote={p.chapter.quote}
                      attribution={metadata.author}
                      partLabel={p.chapter.partLabel}
                    />
                  </BookPage>
                );
              }

              return (
                <BookPage
                  key={`p-${idx}`}
                  pageNumber={pageNum}
                  totalPages={pages.length}
                  isLeft={isLeft}
                >
                  <ClosingPage onCloseBook={handleCloseBook} metadata={metadata} />
                </BookPage>
              );
            })}
          </HTMLFlipBook>
        </div>
      </div>

      {/* Subtle Reading Progress Indicator at Bottom */}
      <div className="pt-4">
        <ReadingProgress
          currentPage={currentPageIndex}
          totalPages={pages.length}
        />
      </div>
    </section>
  );
}