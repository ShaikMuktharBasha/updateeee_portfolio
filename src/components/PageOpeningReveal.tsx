import React, { useEffect, useState } from 'react';
import { PixelSwap } from './PixelSwap';

export const PageOpeningReveal: React.FC = () => {
  const [curtainActive, setCurtainActive] = useState(true);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const startRevealTimer = setTimeout(() => {
      setCurtainActive(false);
    }, 550);

    // Safety fallback in case tab is backgrounded
    const fallbackTimer = setTimeout(() => {
      setIsDone(true);
    }, 2600);

    return () => {
      clearTimeout(startRevealTimer);
      clearTimeout(fallbackTimer);
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      className={`fixed inset-0 w-screen h-screen z-[100] ${
        curtainActive ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-hidden="true"
    >
      <PixelSwap
        firstContent={<div className="w-full h-full bg-transparent" />}
        secondContent={
          <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#090d1e] text-[#f6f8ff] overflow-hidden select-none">
            {/* Subtle Horizon Cobalt Glow */}
            <div
              className="absolute inset-0 pointer-events-none opacity-85"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(30, 63, 216, 0.6) 0%, rgba(56, 189, 248, 0.16) 35%, rgba(9, 13, 30, 0.97) 75%)',
              }}
            />

            {/* Minimal Pixel Grid Texture */}
            <div
              className="absolute inset-0 pointer-events-none opacity-25"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(165, 216, 255, 0.45) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />

            {/* Centered Branded Wordmark */}
            <div className="relative z-10 flex flex-col items-center text-center px-6">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#38bdf8] animate-pulse shadow-[0_0_10px_#38bdf8]" />
                <span className="text-[11px] font-mono tracking-[0.28em] uppercase text-[#a5d8ff]">
                  Initializing Portfolio
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
                MUKTHAR<span className="text-[#38bdf8]">.</span>
              </h1>

              <p className="mt-2.5 text-xs font-mono tracking-widest uppercase text-[#93c5fd]/85">
                AI/ML &amp; Full-Stack Engineer
              </p>
            </div>
          </div>
        }
        pattern="center"
        pixelSize={48}
        gap={2}
        pixelRadius={12}
        pixelScale={0}
        pixelSpin={35}
        duration={900}
        pixelDuration={450}
        randomness={0.25}
        bounce={0.3}
        trigger="none"
        intro={false}
        initialActive={true}
        active={curtainActive}
        onComplete={(active) => {
          if (!active) {
            setIsDone(true);
          }
        }}
        aspectRatio="auto"
        className="w-full h-full"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};
