'use client';

import React, { forwardRef } from 'react';

interface BookPageProps {
  children: React.ReactNode;
  pageNumber?: number;
  totalPages?: number;
  runningHeader?: string;
  isLeft?: boolean;
  className?: string;
}

const BookPage = forwardRef<HTMLDivElement, BookPageProps>(
  (
    {
      children,
      pageNumber,
      totalPages,
      runningHeader = 'The Story of My Life — Md Zikrullah',
      isLeft = false,
      className = '',
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        data-density="soft"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(42, 33, 24, 0.08) 0%, rgba(250, 246, 238, 0) 7%, rgba(250, 246, 238, 0) 93%, rgba(42, 33, 24, 0.07) 100%)',
        }}
        className={`relative h-full w-full overflow-hidden bg-[#faf6ee] text-[#1c1917] select-none sm:select-text ${className}`}
      >
        {/* Subtle Gutter Shadow Near Center Spine */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 w-8 ${
            isLeft
              ? 'right-0 bg-gradient-to-l from-black/[0.08] to-transparent'
              : 'left-0 bg-gradient-to-r from-black/[0.08] to-transparent'
          }`}
        />

        {/* Page Content */}
        <div className="relative z-10 flex h-full flex-col justify-between px-5 py-5 sm:px-8 sm:py-6">
          {/* Top Editorial Running Head */}
          <div className="flex items-center justify-between border-b border-[#8c7a65]/25 pb-2 font-sans text-[10px] uppercase tracking-[0.22em] text-[#6e5f51]">
            <span className="truncate">{runningHeader}</span>
          </div>

          {/* Main Body */}
          <div className="min-h-0 flex-1 overflow-y-auto py-4 [scrollbar-width:thin]">
            {children}
          </div>

          {/* Bottom Subtle Page Number */}
          <div className="flex items-center justify-between border-t border-[#8c7a65]/25 pt-2.5 font-sans text-[11px] tracking-[0.18em] text-[#6e5f51]">
            <span>{isLeft ? 'MD ZIKRULLAH' : ''}</span>
            <span className="font-medium text-[#3b2f25]">
              {typeof pageNumber === 'number'
                ? totalPages
                  ? `${pageNumber} / ${totalPages}`
                  : `${pageNumber}`
                : ''}
            </span>
            <span>{!isLeft ? 'AUTOBIOGRAPHY' : ''}</span>
          </div>
        </div>
      </div>
    );
  }
);

BookPage.displayName = 'BookPage';

export default BookPage;