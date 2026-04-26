import { motion } from 'framer-motion';
import type { Critique } from '../types';

interface Props {
  size?: number;
  critique: Critique | null;
  isTyping: boolean;
}

// Mouth shapes by mood
function MouthFor(rating: Critique['rating'] | null) {
  if (rating === 'love') {
    // slight upturn
    return (
      <>
        <path
          d="M44 50 Q50 54 56 50"
          stroke="#2A2218"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </>
    );
  }
  if (rating === 'hate') {
    // deep frown
    return (
      <>
        <path
          d="M43 53 Q50 47 57 53"
          stroke="#2A2218"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </>
    );
  }
  // default flat unimpressed
  return (
    <>
      <line
        x1="44"
        y1="50"
        x2="56"
        y2="50"
        stroke="#2A2218"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M44 50 Q42 52 43 53"
        stroke="#2A2218"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M56 50 Q58 52 57 53"
        stroke="#2A2218"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </>
  );
}

export function BigBoss({ size = 120, critique, isTyping }: Props) {
  return (
    <motion.svg
      role="img"
      aria-label="Big Boss — your playlist's harshest judge"
      width={size}
      height={size * 1.15}
      viewBox="0 0 100 115"
      fill="none"
      animate={
        isTyping
          ? { y: [0, -2, 0, -1, 0] } // subtle "talking" jitter
          : { y: [0, -4, 0] }
      }
      transition={{
        duration: isTyping ? 0.4 : 3.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {/* chair back */}
      <rect x="18" y="56" width="64" height="36" rx="5" fill="#E0D9D0" />
      {/* seat */}
      <rect x="14" y="88" width="72" height="10" rx="4" fill="#D0C9BF" />
      {/* legs */}
      <rect x="20" y="96" width="5" height="18" rx="2.5" fill="#C5BEB5" />
      <rect x="75" y="96" width="5" height="18" rx="2.5" fill="#C5BEB5" />
      {/* seat shadow */}
      <rect
        x="14"
        y="95"
        width="72"
        height="2"
        rx="1"
        fill="#BFB8AE"
        opacity="0.6"
      />

      {/* jacket */}
      <rect x="28" y="64" width="44" height="28" rx="8" fill="#2A2218" />
      <path d="M50 64 L44 76 L50 78 L56 76 Z" fill="#F3F1EE" />
      <rect x="56" y="68" width="8" height="5" rx="1" fill="#B83050" opacity="0.8" />

      {/* neck */}
      <rect x="44" y="56" width="12" height="12" rx="4" fill="#C8A882" />

      {/* head */}
      <circle cx="50" cy="38" r="22" fill="#C8A882" />

      {/* hair */}
      <path d="M30 28 Q34 14 50 12 Q66 14 70 28 L68 30 Q50 18 32 30 Z" fill="#2A2218" />

      {/* glasses */}
      <rect
        x="28"
        y="30"
        width="18"
        height="13"
        rx="3"
        fill="rgba(0,0,0,0.06)"
        stroke="#2A2218"
        strokeWidth="1.8"
      />
      <rect
        x="54"
        y="30"
        width="18"
        height="13"
        rx="3"
        fill="rgba(0,0,0,0.06)"
        stroke="#2A2218"
        strokeWidth="1.8"
      />
      <line x1="46" y1="36" x2="54" y2="36" stroke="#2A2218" strokeWidth="1.5" />
      <line x1="28" y1="36" x2="20" y2="34" stroke="#2A2218" strokeWidth="1.5" />
      <line x1="72" y1="36" x2="80" y2="34" stroke="#2A2218" strokeWidth="1.5" />
      <circle cx="37" cy="36" r="2" fill="#2A2218" />
      <circle cx="63" cy="36" r="2" fill="#2A2218" />
      <path
        d="M29 28 Q37 24 45 27"
        stroke="#2A2218"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M55 26 Q63 23 71 27"
        stroke="#2A2218"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* mouth — reactive */}
      {MouthFor(critique?.rating ?? null)}

      {/* arms crossed */}
      <path
        d="M72 72 Q76 76 74 82 Q62 86 42 82"
        stroke="#C8A882"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M28 74 Q24 78 26 84 Q38 88 58 84"
        stroke="#C8A882"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
    </motion.svg>
  );
}
