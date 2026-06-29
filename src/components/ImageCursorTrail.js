'use client';

import React, { useEffect, useState } from 'react';

const TRAIL_IMAGES = [
  'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=200&auto=format&fit=crop', // Rose
  'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=200&auto=format&fit=crop', // Heart Light
  'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=200&auto=format&fit=crop', // Love sketch
  'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?q=80&w=200&auto=format&fit=crop', // Sunset Couple
  'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=200&auto=format&fit=crop', // Wedding ring
  'https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?q=80&w=200&auto=format&fit=crop', // Cherry blossom
];

export default function ImageCursorTrail({ containerRef }) {
  const [images, setImages] = useState([]);

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    let lastX = 0;
    let lastY = 0;
    const distanceThreshold = 75; // Distance in pixels to move before spawning next image
    let imgIndex = 0;

    const spawnImage = (x, y) => {
      const id = Date.now() + Math.random().toString(36).substring(2, 9);
      const rotation = -20 + Math.random() * 40; // angle between -20 and 20
      const size = 110 + Math.random() * 40; // size between 110px and 150px
      const imgUrl = TRAIL_IMAGES[imgIndex % TRAIL_IMAGES.length];
      imgIndex++;

      const newImage = {
        id,
        x,
        y,
        imgUrl,
        rotationStyle: `${rotation}deg`,
        style: {
          left: `${x}px`,
          top: `${y}px`,
          width: `${size}px`,
          height: `${size}px`,
        },
      };

      setImages((prev) => [...prev, newImage]);

      // Auto remove image after its animation completes (1000ms)
      setTimeout(() => {
        setImages((prev) => prev.filter((img) => img.id !== id));
      }, 1000);
    };

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const dx = x - lastX;
      const dy = y - lastY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (lastX === 0 && lastY === 0) {
        lastX = x;
        lastY = y;
        return;
      }

      if (distance > distanceThreshold) {
        spawnImage(x, y);
        lastX = x;
        lastY = y;
      }
    };

    const handleTouchStart = (e) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      const rect = container.getBoundingClientRect();
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;

      // Reset last position
      lastX = x;
      lastY = y;

      // Spawn immediately on touch start
      spawnImage(x, y);
    };

    const handleTouchMove = (e) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      const rect = container.getBoundingClientRect();
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;

      const dx = x - lastX;
      const dy = y - lastY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > distanceThreshold) {
        spawnImage(x, y);
        lastX = x;
        lastY = y;
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
    };
  }, [containerRef]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      <style>{`
        .trail-image-card {
          position: absolute;
          border: 3px solid #ffffff;
          border-bottom-width: 14px;
          box-shadow: 0 10px 30px -5px rgba(123, 0, 30, 0.18), 0 8px 12px -6px rgba(0, 0, 0, 0.12);
          background: #ffffff;
          overflow: hidden;
          animation: trailFadeOut 1s forwards cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform, opacity;
        }

        @keyframes trailFadeOut {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.3) rotate(var(--trail-rotation, 0deg));
          }
          15% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.05) rotate(var(--trail-rotation, 0deg));
          }
          30% {
            transform: translate(-50%, -50%) scale(1) rotate(var(--trail-rotation, 0deg));
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.55) translateY(45px) rotate(calc(var(--trail-rotation, 0deg) + 12deg));
          }
        }
      `}</style>
      {images.map((img) => (
        <div
          key={img.id}
          className="trail-image-card"
          style={{
            ...img.style,
            '--trail-rotation': img.rotationStyle,
          }}
        >
          <img
            src={img.imgUrl}
            alt="trail"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}
