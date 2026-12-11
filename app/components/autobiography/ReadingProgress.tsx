// app/components/autobiography/ReadingProgress.tsx
'use client';

import React from 'react';

interface ReadingProgressProps {
  currentPage: number;
  totalPages: number;
}

export default function ReadingProgress({
  currentPage,
  totalPages,
}: ReadingProgressProps) {
  const safeTotal = Math.max(1, totalPages);
  const percent = Math.min(100, Math.round(((currentPage + 1) / safeTotal) * 100));

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex items-center justify-between font-sans text-[10px] uppercase tracking-[0.22em] text-[#6e5f51] mb-1.5">
        <span>Reading Progress</span>
        <span>
          Page {currentPage + 1} of {safeTotal} ({percent}%)
        </span>
      </div>
      <div className="h-[2px] w-full bg-[#8c7a65]/25 overflow-hidden">
        <div
          style={{ width: `${percent}%` }}
          className="h-full bg-[#8a6834] transition-all duration-300"
        />
      </div>
    </div>
  );
}