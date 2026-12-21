'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { AutobiographyChapter } from '@/app/data/autobiographyChapters';

export default function PhotoPage({ chapter }: { chapter: AutobiographyChapter }) {
  const [failed, setFailed] = useState(false);
  const hasImage = chapter.imageUrl.trim() && !failed;

  return (
    <section className="flex h-full flex-col justify-center gap-4 font-serif">
      <header>
        <p className="flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.24em] text-[#865e32]">
          Chapter {String(chapter.number).padStart(2, '0')}
          <span className="h-px flex-1 bg-[#aa8456]/50" />
        </p>
        <h2 className="mt-3 text-balance text-[1.85rem] leading-[1.08] tracking-tight sm:text-[2.15rem]">
          {chapter.title}
        </h2>
      </header>
      {hasImage && (
        <figure className="flex min-h-36 flex-1 flex-col gap-2">
          <div className={chapter.imageUrl === '/story/charminar.jpg'
            ? 'relative mx-auto w-[72%] max-w-[260px] flex-1 overflow-hidden'
            : 'relative flex-1 overflow-hidden bg-[#ede4d3]'}>
            <Image
              fill
              unoptimized
              src={chapter.imageUrl}
              alt={chapter.imageAlt || chapter.title}
              draggable={false}
              style={chapter.imageUrl === '/story/charminar.jpg' ? { objectPosition: 'top' } : undefined}
              onError={() => setFailed(true)}
              className="pointer-events-none object-cover saturate-[.85]"
            />
          </div>
          {chapter.imageCaption && (
            <figcaption className="text-[13px] italic leading-snug text-[#66513d]">
              {chapter.imageCaption}
            </figcaption>
          )}
        </figure>
      )}
      <p className="border-t border-[#aa8456]/40 pt-3 text-lg leading-snug text-[#483526] sm:text-xl">
        {chapter.hook}
      </p>
    </section>
  );
}
