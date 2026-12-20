"use client";

import { useEffect, useRef } from "react";
import styles from "./PortfolioIntro.module.css";

export default function PortfolioIntro() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const intro = dialog.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!intro || reducedMotion.matches || location.pathname !== "/" || location.hash || window.scrollY > 0) {
      return;
    }

    const dismiss = () => intro.close();
    intro.showModal();
    reducedMotion.addEventListener("change", dismiss);
    // Keep the page accessible even if the animation is interrupted.
    const timeout = window.setTimeout(dismiss, 3000);
    return () => {
      window.clearTimeout(timeout);
      reducedMotion.removeEventListener("change", dismiss);
      dismiss();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.intro}
      aria-label="Md Zikrullah portfolio introduction"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <button
        type="button"
        className={styles.stage}
        aria-label="Skip introduction"
        onClick={() => dialog.current?.close()}
      >
        <span className={styles.identity}>
          <svg className={styles.mark} viewBox="0 0 244 148" aria-hidden="true">
            <defs>
              <linearGradient id="intro-gold" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#ffaf00" />
                <stop offset=".48" stopColor="#ffe3a0" />
                <stop offset=".8" stopColor="#ffb21a" />
                <stop offset="1" stopColor="#ff9700" />
              </linearGradient>
              {/* The masks trace the pen strokes over the tapered letterforms. */}
              <mask id="intro-m">
                <path className={styles.pen} pathLength="1" d="M26 91 C-2 92 20 139 46 75 L70 17 L76 107 L140 16 L108 98 Q102 125 131 99" />
              </mask>
              <mask id="intro-z">
                <path className={styles.pen} pathLength="1" d="M141 55 Q147 28 175 35 T217 29 L131 112 Q145 96 183 117 T237 97" />
              </mask>
            </defs>
            <path
              fill="#fffaf0"
              mask="url(#intro-m)"
              d="M26 90 C7 86 4 111 20 113 C43 116 51 67 69 26 L70 111 H74 L128 34 L103 93 C93 118 112 123 132 99 L130 97 C116 111 111 110 117 95 L151 13 H136 L83 89 L82 13 H69 C51 59 38 111 21 110 C9 109 12 94 25 95 Z"
            />
            <path
              fill="url(#intro-gold)"
              mask="url(#intro-z)"
              d="M139 55 C153 4 190 49 218 23 L220 26 L146 102 C176 91 208 152 234 95 L237 96 C214 174 163 90 129 117 L126 114 L198 39 C173 48 154 24 142 56 Z"
            />
            <path className={styles.spark} fill="#ffe6a7" d="M213 61 Q214 73 225 74 Q214 75 213 87 Q212 75 201 74 Q212 73 213 61Z" />
          </svg>
          <span className={styles.name}>Md Zikrullah<span>.</span></span>
          <span className={styles.role}>Full-Stack Developer</span>
        </span>
        <span className={styles.skip}>Skip intro <span aria-hidden="true">→</span></span>
      </button>
    </dialog>
  );
}
