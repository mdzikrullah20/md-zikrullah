// app/components/autobiography/TableOfContents.tsx
'use client';

import React from 'react';
import { AutobiographyChapter, BookPartMeta } from '@/app/data/autobiographyChapters';

interface TableOfContentsProps {
  chapters: AutobiographyChapter[];
  parts: BookPartMeta[];
  chapterPageMap: Record<string, number>;
  onSelectChapter: (pageIndex: number) => void;
  title?: string;
}

export default function TableOfContents({
  chapters,
  parts,
  chapterPageMap,
  onSelectChapter,
  title = 'Chapters & Parts',
}: TableOfContentsProps) {
  return (
    <div className="space-y-5">
      <div className="border-b border-[#8c7a65]/30 pb-2.5">
        {/* <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#8a6834]">
          Contents
        </p> */}
        <h2
          style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
          className="mt-1 text-2xl sm:text-3xl font-normal text-[#1c1917]"
        >
          {title}
        </h2>
      </div>

      <div className="space-y-4">
        {parts.map((part) => {
          const partChapters = chapters.filter((c) => c.partId === part.id);
          return (
            <div key={part.id} className="space-y-1.5">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6e5f51]">
                {part.roman} — {part.title}
              </p>
              <ul className="space-y-1">
                {partChapters.map((ch) => {
                  const targetPage = chapterPageMap[ch.id] ?? 0;
                  return (
                    <li key={ch.id}>
                      <button
                        type="button"
                        onClick={() => onSelectChapter(targetPage)}
                        className="group flex w-full items-baseline justify-between gap-2 py-0.5 text-left transition-colors hover:text-[#8a6834] cursor-pointer"
                      >
                        <span
                          style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
                          className="text-sm sm:text-base text-[#1c1917] group-hover:italic group-hover:text-[#8a6834]"
                        >
                          <span className="font-sans text-xs text-[#6e5f51] mr-2">
                            {String(ch.number).padStart(2, '0')}.
                          </span>
                          {ch.title}
                        </span>
                        <span className="shrink-0 font-sans text-xs text-[#6e5f51]">
                          p. {targetPage + 1}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}