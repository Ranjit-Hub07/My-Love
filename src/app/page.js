'use client';

import React, { useEffect, useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import emailjs from '@emailjs/browser';

export default function Home() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isAccepted, setIsAccepted] = useState(false);

  useEffect(() => {
    // Immediate visibility fix
    document.querySelectorAll('.motion-safe-reveal').forEach((el) => el.classList.add('active'));
  }, []);

  const handleNoHover = () => {
    // Move all over the page
    const padding = 100;
    const x = Math.random() * (window.innerWidth - padding * 2) - (window.innerWidth / 2) + padding;
    const y = Math.random() * (window.innerHeight - padding * 2) - (window.innerHeight / 2) + padding;
    setNoButtonPos({ x, y });
  };

  const handleYesClick = () => {
    setIsAccepted(true);

    // 1. Send Email Notification
    // Replace these strings with your actual IDs from EmailJS dashboard
    const SERVICE_ID = "service_kiu7a4l";
    const TEMPLATE_ID = "template_sajbpx4";
    const PUBLIC_KEY = "Gp8eC0wAZVi2kVL1i";

    emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      title: "Proposal Accepted!",
      name: "Hey Buddy",
      message: "She said YES! The proposal has been accepted! ❤️",
    }, PUBLIC_KEY)
      .then(() => {
        console.log('Email sent successfully!');
      }, (error) => {
        console.log('Failed to send email...', error.text);
      });

    // 2. Burst of Hearts
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 200 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      // Hearts and Firecrackers
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#7b001e', '#c21e56', '#ff0000'],
        shapes: ['heart']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#7b001e', '#c21e56', '#ff0000'],
        shapes: ['heart']
      });
    }, 250);

    // 2. Center Firecracker Burst
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#7b001e', '#c21e56', '#ffffff']
    });
  };

  return (
    <>
      <div className="bg-[#fbf9f5] font-body text-[#1b1c1a] scroll-smooth min-h-screen relative overflow-hidden">
        {/* Falling Hearts & Blossoms Background - Root Level */}
        <div className="fixed inset-0 pointer-events-none z-[100]">
          <div className="petal petal-1"><span className="material-symbols-outlined text-[#ff0000]/40 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
          <div className="petal petal-2"><span className="material-symbols-outlined text-[#ffb7c5]/60 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span></div>
          <div className="petal petal-3"><span className="material-symbols-outlined text-[#ff0000]/40 text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
          <div className="petal petal-4"><span className="material-symbols-outlined text-[#ffb7c5]/50 text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span></div>
          <div className="petal petal-5"><span className="material-symbols-outlined text-[#ff0000]/40 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
          <div className="petal petal-6"><span className="material-symbols-outlined text-[#ffb7c5]/60 text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span></div>
          <div className="petal petal-7"><span className="material-symbols-outlined text-[#ff0000]/40 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
          <div className="petal petal-8"><span className="material-symbols-outlined text-[#ffb7c5]/50 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span></div>
          <div className="petal petal-9"><span className="material-symbols-outlined text-[#ff0000]/30 text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
          <div className="petal petal-10"><span className="material-symbols-outlined text-[#ffb7c5]/60 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span></div>
          <div className="petal petal-11"><span className="material-symbols-outlined text-[#ff0000]/30 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
          <div className="petal petal-12"><span className="material-symbols-outlined text-[#ffb7c5]/50 text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span></div>
          <div className="petal petal-13"><span className="material-symbols-outlined text-[#ff0000]/30 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
          <div className="petal petal-14"><span className="material-symbols-outlined text-[#ffb7c5]/60 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span></div>
          <div className="petal petal-15"><span className="material-symbols-outlined text-[#ff0000]/30 text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
          <div className="petal petal-16"><span className="material-symbols-outlined text-[#ffb7c5]/50 text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span></div>
          {/* Even Larger Hearts for Depth */}
          <div className="petal petal-large-1"><span className="material-symbols-outlined text-[#ff0000]/20 text-7xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
          <div className="petal petal-large-2"><span className="material-symbols-outlined text-[#7b001e]/15 text-[10rem]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
          <div className="petal petal-large-3"><span className="material-symbols-outlined text-[#ff0000]/20 text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
          <div className="petal petal-large-4"><span className="material-symbols-outlined text-[#7b001e]/12 text-[8rem]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
          <div className="petal petal-large-5"><span className="material-symbols-outlined text-[#ff0000]/18 text-7xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></div>
        </div>

        <header className="fixed top-0 w-full z-50 bg-[#fbf9f5]/40 backdrop-blur-2xl border-b border-[#7b001e]/5 transition-all duration-500">
          <nav className="flex justify-between items-center h-20 px-4 md:px-6 max-w-[1120px] mx-auto w-full">
            <div className="flex items-center gap-2 md:gap-3">
              <span className="material-symbols-outlined text-[#7b001e] text-2xl md:text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              <span className="font-display text-[#7b001e] text-xl md:text-2xl tracking-tight font-bold">Our Eternal Love</span>
            </div>
          </nav>
        </header>

        <main>
          {/* Hero Section */}
          <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden pt-20" id="story">
            <div className="absolute inset-0 z-0">
              <img className="w-full h-full object-cover scale-110 opacity-30 blur-sm" alt="Romantic Background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsU47r1_F3-i-cO0qODd6zg8-yRvuChZAvxK7o5DPtyTG1gHrdxIq95m9gpi1WZwmqjEofAwB8p-QV2gJRPypABdcjgsfsLti0omPZMYxGxWfKSSv3a-FaiOjQoXdmdt9hyTwz2S0yCuuN8ijRotsZEuTaz1DZN3usugZ6uZXNVbcElksAuLDud0QotX9nBTzvfnhKirw_ToDhm_fTTHKn-zChVcilh4IwJw7m3Khv_qdNiOekPoilnNDY_MIJ3jMt0u34xj1Xdb0" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#fbf9f5]/0 via-[#fbf9f5]/40 to-[#fbf9f5]"></div>
            </div>
            <div className="relative z-10 text-center px-4 md:px-6 max-w-5xl mx-auto motion-safe-reveal active">
              <span className="text-xs md:text-sm text-[#7b001e] uppercase tracking-[0.3em] md:tracking-[0.4em] mb-6 md:mb-8 block font-bold animate-pulse">Exclusively Yours</span>
              <h1 className="font-display text-4xl md:text-7xl text-[#7b001e] mb-8 md:mb-10 leading-[1.1]">A Love Like <br className="hidden md:block" /><span className="text-editorial text-[#7b001e]">No Other</span></h1>
              <p className="text-base md:text-lg text-[#584141] mb-10 md:mb-14 max-w-2xl mx-auto leading-relaxed px-4">
                Every moment with you is a beautiful dream come true. You are my today, my tomorrow, and my forever.
              </p>
              <div className="flex flex-col items-center justify-center gap-4">
                <a href="#letter" className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center active:scale-90 transition-all group">
                  <svg viewBox="0 0 24 24" className="absolute inset-0 w-full h-full fill-[#7b001e] drop-shadow-2xl transition-transform duration-500 group-hover:scale-110">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                  <span className="material-symbols-outlined text-white text-2xl md:text-3xl relative z-10 animate-bounce">arrow_downward</span>
                </a>
                <span className="font-display text-lg md:text-xl text-[#7b001e] font-bold tracking-wider">Read My Heart</span>
              </div>
            </div>
          </section>

          {/* Letter Section */}
          <section className="py-16 md:py-24 px-4 md:px-6 bg-[#fbf9f5] overflow-hidden" id="letter">
            <div className="max-w-[1120px] mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
                <div className="relative motion-safe-reveal">
                  <div className="aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl relative group interactive-card">
                    <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Couple" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDJsq-ekV-ee1kY8-cLQ4OvifJec1rUqyb8D03OcEQA3VhSagm-4p2XHVMTm3ohAA7QxzqmRWo4T4zCzU1yy8kX_jkuMWQ5miCkGTni_N6oZOhPi3lN_G3iPsbzh9vsrVnUZ7zBa2oFIsc379VjxOhZRNp_LbHIZ68NxUpFljPiiNqBZfZpWpoC2lHQzeSmJ3imu2keKmHuv3rmy8tw9y7qH0zGgjztr5BQcSr7pwJ-BRNdM2EpwNLu4Wff34X2QVRMt7hsHgjp6U" />
                  </div>
                  <div className="absolute -bottom-6 -right-4 md:-bottom-10 md:-right-10 w-40 h-40 md:w-56 md:h-56 glass-card-premium rounded-[2rem] md:rounded-[2.5rem] flex flex-col items-center justify-center p-6 md:p-8 border-2 border-white/40 rotate-3 shadow-xl hover-lift">
                    <p className="text-[10px] md:text-sm text-[#7b001e] uppercase tracking-widest mb-1 md:mb-2">Our Story</p>

                  </div>
                </div>
                <div className="glass-card-premium p-8 md:p-20 rounded-[2.5rem] md:rounded-[4rem] relative motion-safe-reveal mt-10 lg:mt-0">
                  <h2 className="font-display text-3xl md:text-5xl text-[#7b001e] mb-8 md:mb-10">My Dearest Love,</h2>
                  <div className="space-y-6 md:space-y-8 text-[#584141] text-base md:text-lg leading-relaxed italic">
                    <p className="first-letter:text-5xl md:first-letter:text-6xl first-letter:font-bold first-letter:text-[#7b001e] first-letter:mr-3 first-letter:float-left">Every moment with you feels like a dream I never want to wake up from. You are the quiet in my storm and the spark in my darkest days.</p>
                    <p>I remember the first time our eyes met, and the world seemed to slow down. I didn&apos;t know then that I was looking at my entire future.</p>
                    <p>Your laughter is my favorite melody. There is no version of my life that doesn&apos;t have you as its center.</p>
                  </div>
                  <div className="mt-10 md:mt-14 pt-8 md:pt-10 border-t border-[#7b001e]/10">
                    <p className="font-display text-2xl md:text-3xl text-[#7b001e] italic">Forever Yours,</p>

                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery Section */}
          <section className="py-16 md:py-24 bg-[#efeeea]/30 relative" id="gallery">
            <div className="px-4 md:px-6 max-w-[1120px] mx-auto">
              <div className="text-center mb-16 md:mb-24 motion-safe-reveal">
                <h2 className="font-display text-4xl md:text-5xl text-[#7b001e] mb-4 md:mb-6"><span className="text-editorial">Cherished</span> Moments</h2>
                <div className="w-24 md:w-32 h-1.5 bg-gradient-to-r from-transparent via-[#7b001e]/40 to-transparent mx-auto rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                <div className="md:col-span-8 aspect-video md:aspect-auto glass-card-premium rounded-[2rem] md:rounded-[3rem] overflow-hidden group relative motion-safe-reveal interactive-card">
                  <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Dinner scene" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkbJJRf50KrZsq6L6nRYMtEArJJa_OO84-gXQnZxj4H3ts_uA8jHymrX8Mhd6BDE831XNJSjHQkkvHBE39ryyja0a55uFF_DontUkc_BGO7l6HMh6Hjw6_4YWOio8O0iHfEPLYHFLyU11uSl2lq4lBXe5tlNgE0LwtyceEzYBiQdSF-Y5uouPb-A7tzeAFn6xdzyGZirG-zc66AGw9tLaOEcgL5c65O4TMjbCQvxvUWOdljNxGcdrQKEw-QtvTJVnIpjiJl1NArrk" />
                </div>
                <div className="md:col-span-4 aspect-square md:aspect-auto glass-card-premium rounded-[2rem] md:rounded-[3rem] overflow-hidden group relative motion-safe-reveal interactive-card">
                  <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Coffee cups" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO8SqLYnfa1UlGihEJCsVBelHyPjYhCXxlfaccUAPD0ZU4VLIOVyFPpPS_F4oCCZV2K1BfkjRAW_3yNPxcaCN5t-J5e66yb_fUDUfjkXnUelh90HxAoXWh8ilImFEzcvNMYZJ6bvKD5kf0yVUoS5pkRtKhdN-vvy-eDGP2yTTSDYldfZ8fHZ0-fLngnEPHU3pp-iuhFRk4khnkIdAD6DHAIm6K_O0eHEw2mKZM0VLoQ63i36Z8gq4AVhvL5t9xn9DQ8FtrzWKjU8Y" />
                </div>
              </div>
            </div>
          </section>

          {/* Proposal Section */}
          <section className="py-24 md:py-[160px] px-4 md:px-6 relative overflow-hidden flex items-center justify-center min-h-screen" id="proposal">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full md:w-[800px] h-full md:h-[800px] bg-[#7b001e]/10 rounded-full blur-[100px] md:blur-[150px] animate-pulse"></div>
            </div>
            <div className="relative z-10 text-center w-full max-w-4xl modern-glass p-10 md:p-28 rounded-[3rem] md:rounded-[5rem] shadow-[0_50px_100px_-20px_rgba(123,0,30,0.25)] border border-white/20 motion-safe-reveal">
              {isAccepted ? (
                <div className="animate-slide-up">
                  <span className="material-symbols-outlined text-gradient text-7xl md:text-9xl mb-6 inline-block" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                  <h2 className="font-display text-4xl md:text-8xl text-[#7b001e] mb-6">Forever & Always!</h2>
                  <p className="text-xl md:text-2xl text-[#584141] italic font-display">You just made me the happiest person in the world. ❤️</p>
                </div>
              ) : (
                <>
                  <div className="mb-10 md:mb-12">
                    <span className="material-symbols-outlined text-gradient text-6xl md:text-8xl mb-6 inline-block animate-bounce" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                    <h2 className="font-display text-3xl md:text-7xl text-[#7b001e] mb-8 md:mb-12"><span className="text-editorial">Will You Be My</span> <br /><span className="text-gradient">Everything?</span></h2>
                  </div>
                  <div className="flex flex-row items-center justify-center gap-8 md:gap-20 mt-8 md:mt-12 scale-90 md:scale-100">
                    {/* Yes Button (Minimalist Heart) */}
                    <div className="flex flex-col items-center">
                      <div className="relative">
                        {/* Heart Pulsing Background (Smaller for Mobile) */}
                        <div className="absolute inset-0 z-0 heart-pulse flex items-center justify-center">
                          <svg viewBox="0 0 24 24" className="w-32 h-32 md:w-64 md:h-64 fill-[#7b001e]/20">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </div>

                        <button
                          onClick={handleYesClick}
                          className="relative z-10 w-24 h-24 md:w-44 md:h-44 flex items-center justify-center active:scale-90 transition-all duration-300"
                        >
                          <svg viewBox="0 0 24 24" className="absolute inset-0 w-full h-full fill-[#7b001e] drop-shadow-2xl">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* No Button (Minimalist Broken Heart) */}
                    <div className="flex flex-col items-center">
                      <div className="relative">
                        {/* Heart Pulsing Background (Smaller for Mobile) */}
                        <div className="absolute inset-0 z-0 heart-pulse flex items-center justify-center">
                          <svg viewBox="0 0 24 24" className="w-32 h-32 md:w-64 md:h-64 fill-[#7b001e]/5">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </div>

                        <button
                          onMouseEnter={handleNoHover}
                          onTouchStart={handleNoHover}
                          style={{
                            transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                            transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                          }}
                          className="relative z-10 w-24 h-24 md:w-44 md:h-44 flex items-center justify-center active:scale-90 transition-all"
                        >
                          <svg viewBox="0 0 24 24" className="absolute inset-0 w-full h-full fill-[#7b001e]/10 stroke-[#7b001e]/30 stroke-[0.5px]">
                            {/* Broken Heart Path */}
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                            <path d="M12 4v17" className="stroke-[#7b001e]/40 stroke-[1.5px] fill-none" />
                            <path d="M11 6l2 2-2 2 2 2-2 2 2 2" className="stroke-[#7b001e]/40 stroke-[1.5px] fill-none" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
