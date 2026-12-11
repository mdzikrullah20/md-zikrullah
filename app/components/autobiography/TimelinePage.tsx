// app/components/autobiography/TimelinePage.tsx
'use client';

import React from 'react';
import { TimelineMilestone } from '@/app/data/autobiographyChapters';

interface TimelinePageProps {
  milestones: TimelineMilestone[];
  title?: string;
}

export default function TimelinePage({
  milestones,
  title = 'Personal Timeline',
}: TimelinePageProps) {
  return (
    <div className="space-y-4">
      <div className="border-b border-[#8c7a65]/30 pb-2.5">
        {/* <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#8a6834]">
          Chronicle
        </p> */}
        <h2
          style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
          className="mt-1 text-2xl sm:text-3xl font-normal text-[#1c1917]"
        >
          {title}
        </h2>
      </div>

      <ol className="relative border-l border-dotted border-[#8a6834]/70 pl-4 space-y-3">
        {milestones.map((m, idx) => (
          <li key={idx} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-[#8a6834]"
            />
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a6834]">
              {m.dateLabel}
              {!m.confirmed && (
                <span className="ml-2 normal-case tracking-normal text-[#6e5f51]">
                  Unconfirmed
                </span>
              )}
            </p>
            <p
              style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
              className="text-base font-medium leading-snug text-[#1c1917]"
            >
              {m.title}
            </p>
            <p className="font-sans text-xs leading-relaxed text-[#4f4237]">
              {m.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}