'use client';

import React from 'react';

interface VoiceOrbProps {
  /** true while the assistant is speaking or the mic is listening */
  active: boolean;
  /** optional: speaking gets a slightly stronger pulse than listening */
  speaking?: boolean;
  /** orb diameter in px */
  size?: number;
}

/**
 * Glowing blue "liquid" orb. Idle = slow breathing, active = fast morphing,
 * spinning highlights and a beating pulse. Pure CSS, no video file needed.
 */
export default function VoiceOrb({ active, speaking = false, size = 168 }: VoiceOrbProps) {
  return (
    <div
      className={`pva-orb-wrap ${active ? 'is-active' : ''} ${speaking ? 'is-speaking' : ''}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={active ? 'Voice assistant is active' : 'Voice assistant is idle'}
    >
      <style>{`
        .pva-orb-wrap { position: relative; display: flex; align-items: center; justify-content: center; }

        /* soft outer glow */
        .pva-orb-glow {
          position: absolute; inset: -22%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(40,90,255,.55) 0%, rgba(40,90,255,.18) 45%, transparent 70%);
          filter: blur(14px);
          animation: pva-orb-breathe 5s ease-in-out infinite;
        }

        /* the liquid body */
        .pva-orb-body {
          position: relative; width: 82%; height: 82%;
          overflow: hidden;
          background: radial-gradient(circle at 50% 52%, #01030f 0%, #020718 52%, rgba(22,60,255,.38) 82%, #2b5dff 100%);
          box-shadow:
            0 0 26px 4px rgba(40,90,255,.6),
            inset 0 0 22px 5px rgba(46,98,255,.85),
            inset 0 0 60px 6px rgba(20,50,230,.35);
          border-radius: 58% 42% 52% 48% / 46% 56% 44% 54%;
          animation:
            pva-orb-morph 9s ease-in-out infinite,
            pva-orb-breathe 5s ease-in-out infinite;
        }

        /* bright blue blob (top right) and violet blob (bottom left) orbit inside */
        .pva-orb-spin { position: absolute; inset: 0; }
        .pva-orb-spin.a { animation: pva-orb-rot 14s linear infinite; }
        .pva-orb-spin.b { animation: pva-orb-rot 18s linear infinite reverse; }
        .pva-orb-blob {
          position: absolute; border-radius: 50%; filter: blur(14px);
        }
        .pva-orb-blob.blue {
          width: 46%; height: 46%; top: 6%; right: 6%;
          background: radial-gradient(circle, #2f7bff 0%, rgba(30,100,255,.55) 45%, transparent 72%);
        }
        .pva-orb-blob.violet {
          width: 40%; height: 40%; bottom: 6%; left: 8%;
          background: radial-gradient(circle, #9a55ff 0%, rgba(110,70,255,.55) 45%, transparent 72%);
        }

        /* ACTIVE: faster, bigger, beating */
        .pva-orb-wrap.is-active .pva-orb-body {
          animation:
            pva-orb-morph 2.6s ease-in-out infinite,
            pva-orb-beat .85s ease-in-out infinite;
        }
        .pva-orb-wrap.is-speaking .pva-orb-body { animation-duration: 2.2s, .7s; }
        .pva-orb-wrap.is-active .pva-orb-glow { animation: pva-orb-beat .85s ease-in-out infinite; }
        .pva-orb-wrap.is-active .pva-orb-spin.a { animation-duration: 4.5s; }
        .pva-orb-wrap.is-active .pva-orb-spin.b { animation-duration: 6s; }

        @keyframes pva-orb-morph {
          0%, 100% { border-radius: 58% 42% 52% 48% / 46% 56% 44% 54%; }
          25%      { border-radius: 46% 54% 44% 56% / 58% 44% 56% 42%; }
          50%      { border-radius: 54% 46% 58% 42% / 44% 52% 48% 56%; }
          75%      { border-radius: 44% 56% 48% 52% / 54% 46% 54% 46%; }
        }
        @keyframes pva-orb-rot { to { transform: rotate(360deg); } }
        @keyframes pva-orb-breathe {
          0%, 100% { transform: scale(1); }
          50%      { transform: scale(1.04); }
        }
        @keyframes pva-orb-beat {
          0%, 100% { transform: scale(1); }
          30%      { transform: scale(1.1); }
          60%      { transform: scale(.97); }
        }

        @media (prefers-reduced-motion: reduce) {
          .pva-orb-glow, .pva-orb-body, .pva-orb-spin { animation: none !important; }
        }
      `}</style>

      <span className="pva-orb-glow" aria-hidden="true" />
      <div className="pva-orb-body" aria-hidden="true">
        <span className="pva-orb-spin a">
          <span className="pva-orb-blob blue" />
        </span>
        <span className="pva-orb-spin b">
          <span className="pva-orb-blob violet" />
        </span>
      </div>
    </div>
  );
}