// app/components/autobiography/ChapterPage.tsx
'use client';

import { AutobiographyChapter } from '@/app/data/autobiographyChapters';

interface ChapterPageProps {
  chapter: AutobiographyChapter;
}

export default function ChapterPage({ chapter }: ChapterPageProps) {
  return (
    <article className="space-y-4">
      {/* Part, Chapter & Timeframe Header */}
      <div className="flex items-start justify-between gap-2 border-b border-[#8c7a65]/25 pb-2.5">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#8a6834]">
            {chapter.partLabel} • Chapter {String(chapter.number).padStart(2, '0')}
          </p>
          <p className="mt-0.5 font-sans text-[11px] text-[#6e5f51]">
            {chapter.timeframe}
          </p>
        </div>

      </div>

      {/* Chapter Title */}
      <h3
        style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
        className="text-2xl sm:text-3xl font-normal leading-tight text-[#1c1917]"
      >
        {chapter.title}
      </h3>

      {/* Opening Hook */}
      <p
        style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
        className="text-base sm:text-lg italic leading-relaxed text-[#3b2f25]"
      >
        {chapter.hook}
      </p>

      {/* Main Storytelling Paragraphs */}
      <div className="space-y-3 font-sans text-xs sm:text-sm leading-[1.75] text-[#26211d]">
        {chapter.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {/* Important Quote */}
      <blockquote
        style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
        className="border-l-2 border-[#8a6834] pl-3.5 text-sm sm:text-base italic leading-relaxed text-[#49382e]"
      >
        “{chapter.quote}”
      </blockquote>

      {/* Personal Reflection & What I Learned */}
      <div className="space-y-2 border-t border-[#8c7a65]/25 pt-3 font-sans text-xs leading-relaxed text-[#3b2f25]">
        <p>
          <span className="font-semibold uppercase tracking-wider text-[10px] text-[#8a6834] mr-1.5">
            Reflection:
          </span>
          {chapter.reflection}
        </p>
        <p>
          <span className="font-semibold uppercase tracking-wider text-[10px] text-[#8a6834] mr-1.5">
            What I Learned:
          </span>
          {chapter.whatILearned}
        </p>
      </div>

      {/* Chapter Ending Hook */}
      <p
        style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
        className="pt-2 text-sm italic text-[#57493c]"
      >
        {chapter.nextChapterPrompt}
      </p>
    </article>
  );
}