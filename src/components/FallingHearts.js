'use client';

import { useEffect, useState } from 'react';

const EMOJIS = ['❤️', '💖', '💗', '💓', '💕', '💝', '🌸'];

export default function FallingHearts({ count = 28 }) {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Generate random values only on client-side to prevent Next.js SSR hydration mismatch
    const generatedHearts = Array.from({ length: count }).map((_, index) => {
      const scale = 0.5 + Math.random() * 0.7; // Scale between 0.5 and 1.2
      const delay = Math.random() * -15; // Start immediately but staggered (negative delay)
      const duration = 10 + Math.random() * 12; // Duration between 10s and 22s
      const left = Math.random() * 100; // Position from 0% to 100%
      const opacity = 0.08 + Math.random() * 0.22; // Subtle opacity between 0.08 and 0.3
      const swayDistance = 15 + Math.random() * 30; // Sway distance in px
      const swayDirection = Math.random() > 0.5 ? 1 : -1;
      const rotateDirection = Math.random() > 0.5 ? 360 : -360;
      const startRotation = Math.random() * 360;

      return {
        id: index,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        style: {
          left: `${left}%`,
          fontSize: `${24 * scale}px`,
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
          '--max-opacity': opacity,
          '--sway-distance': `${swayDistance * swayDirection}px`,
          '--rotate-angle': `${rotateDirection + startRotation}deg`,
          '--start-rotation': `${startRotation}deg`,
        },
      };
    });

    setHearts(generatedHearts);
  }, [count]);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-[100]">
      <style>{`
        .falling-heart {
          position: absolute;
          top: -40px;
          user-select: none;
          pointer-events: none;
          will-change: transform, opacity;
          animation-name: fallAndSway;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes fallAndSway {
          0% {
            transform: translateY(-5vh) translateX(0) rotate(var(--start-rotation, 0deg));
            opacity: 0;
          }
          10% {
            opacity: var(--max-opacity, 0.3);
          }
          90% {
            opacity: var(--max-opacity, 0.3);
          }
          100% {
            transform: translateY(105vh) translateX(var(--sway-distance, 20px)) rotate(var(--rotate-angle, 360deg));
            opacity: 0;
          }
        }
      `}</style>
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="falling-heart"
          style={heart.style}
          aria-hidden="true"
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  );
}
