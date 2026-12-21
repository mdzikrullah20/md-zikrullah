import type { AutobiographyChapter } from '@/app/data/autobiographyChapters';

export default function ChapterPage({ chapter }: { chapter: AutobiographyChapter }) {
  // Older studio backups may still contain drafting instructions.
  const paragraphs = chapter.paragraphs.filter(text => text.trim() && !text.trim().startsWith('[PLACEHOLDER:'));

  return (
    <article aria-label={chapter.title} className="flex min-h-full flex-col gap-4 font-serif text-[16px] leading-[1.6] text-[#30261e] lg:text-[18px]">
      <h3 className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#865e32]">
        {chapter.timeframe}
      </h3>
      <div className="space-y-3">
        {paragraphs.map((text, index) => (
          <p key={index} className="first:first-letter:float-left first:first-letter:mr-2 first:first-letter:mt-1 first:first-letter:text-[3.6em] first:first-letter:leading-[0.8] first:first-letter:text-[#855b2f]">
            {text}
          </p>
        ))}
      </div>
      {chapter.quote && (
        <blockquote className="mx-auto max-w-[92%] border-y border-[#aa8456]/45 py-3 text-center text-xl italic leading-snug text-[#76512c] lg:text-2xl">
          “{chapter.quote}”
        </blockquote>
      )}
      <p>{chapter.reflection} {chapter.whatILearned}</p>
      {chapter.nextChapterPrompt && (
        <p className="mt-auto pt-1 text-[15px] italic leading-snug text-[#69533d]">
          {chapter.nextChapterPrompt}
        </p>
      )}
    </article>
  );
}
