import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { SoundEngine } from '../../hooks/useSoundEngine';

export interface BookSpread {
  id: string;
  chapterLabel: string;
  leftPage: React.ReactNode;
  rightPage: React.ReactNode;
}

interface PageTurnBookProps {
  spreads: BookSpread[];
  currentSpreadIndex: number;
  onSpreadChange: (index: number) => void;
  soundEngine: SoundEngine;
}

/**
 * Custom CSS 3D + GSAP realistic page-turning engine.
 * - Desktop (md+): Renders a two-page open hardcover spread with center spine & stacked edges.
 * - Mobile (<md): Renders one full-width readable storybook page at a time (left then right).
 * - Supports touch swipe, corner click, keyboard arrows, and bookmark chapter jumps.
 */
export default function PageTurnBook({
  spreads,
  currentSpreadIndex,
  onSpreadChange,
  soundEngine,
}: PageTurnBookProps) {
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  // On mobile, each spread has 2 sub-pages: 0 = leftPage, 1 = rightPage
  const [mobileSide, setMobileSide] = useState<0 | 1>(0);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);

  const turningLockRef = useRef(false);
  const flipLeafRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const totalSteps = isMobile ? spreads.length * 2 : spreads.length;
  const currentStep = isMobile
    ? currentSpreadIndex * 2 + mobileSide
    : currentSpreadIndex;

  const canGoPrev = currentStep > 0;
  const canGoNext = currentStep < totalSteps - 1;

  const animateTurn = useCallback(
    (direction: 'next' | 'prev', applyStep: () => void) => {
      if (turningLockRef.current) return;
      turningLockRef.current = true;
      soundEngine.playPageTurn();

      if (reducedMotion || !flipLeafRef.current) {
        applyStep();
        turningLockRef.current = false;
        return;
      }

      setFlipDirection(direction);

      requestAnimationFrame(() => {
        const leaf = flipLeafRef.current;
        if (!leaf) {
          applyStep();
          turningLockRef.current = false;
          setFlipDirection(null);
          return;
        }

        const startAngle = direction === 'next' ? 0 : -180;
        const endAngle = direction === 'next' ? -180 : 0;

        gsap.fromTo(
          leaf,
          { rotateY: startAngle },
          {
            rotateY: endAngle,
            duration: 0.72,
            ease: 'power2.inOut',
            onComplete: () => {
              applyStep();
              setFlipDirection(null);
              turningLockRef.current = false;
            },
          }
        );
      });
    },
    [reducedMotion, soundEngine]
  );

  const goNext = useCallback(() => {
    if (!canGoNext) return;
    animateTurn('next', () => {
      if (isMobile) {
        if (mobileSide === 0) {
          setMobileSide(1);
        } else {
          setMobileSide(0);
          onSpreadChange(Math.min(spreads.length - 1, currentSpreadIndex + 1));
        }
      } else {
        onSpreadChange(Math.min(spreads.length - 1, currentSpreadIndex + 1));
      }
    });
  }, [animateTurn, canGoNext, currentSpreadIndex, isMobile, mobileSide, onSpreadChange, spreads.length]);

  const goPrev = useCallback(() => {
    if (!canGoPrev) return;
    animateTurn('prev', () => {
      if (isMobile) {
        if (mobileSide === 1) {
          setMobileSide(0);
        } else {
          setMobileSide(1);
          onSpreadChange(Math.max(0, currentSpreadIndex - 1));
        }
      } else {
        onSpreadChange(Math.max(0, currentSpreadIndex - 1));
      }
    });
  }, [animateTurn, canGoPrev, currentSpreadIndex, isMobile, mobileSide, onSpreadChange]);

  const jumpToSpread = useCallback(
    (targetIdx: number) => {
      if (turningLockRef.current) return;
      if (targetIdx === currentSpreadIndex && (!isMobile || mobileSide === 0)) return;
      const dir = targetIdx >= currentSpreadIndex ? 'next' : 'prev';
      animateTurn(dir, () => {
        setMobileSide(0);
        onSpreadChange(targetIdx);
      });
    },
    [animateTurn, currentSpreadIndex, isMobile, mobileSide, onSpreadChange]
  );

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  // Touch swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    const dy = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const activeSpread = spreads[currentSpreadIndex];

  return (
    <div
      className="relative w-full max-w-[1040px] mx-auto flex flex-col items-center"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Chapter Bookmark Tabs */}
      <nav
        aria-label="Storybook Chapters"
        className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 mb-3 sm:mb-4 px-2"
      >
        {spreads.map((sp, idx) => {
          const isActive = idx === currentSpreadIndex;
          return (
            <button
              key={sp.id}
              type="button"
              onClick={() => jumpToSpread(idx)}
              className={`px-2.5 sm:px-3.5 py-1 font-ui text-[10px] sm:text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer border-b-2 ${
                isActive
                  ? 'border-[#884355] text-[#884355] font-semibold'
                  : 'border-transparent text-[#795747]/65 hover:text-[#884355]'
              }`}
            >
              {sp.chapterLabel}
            </button>
          );
        })}
      </nav>

      {/* Physical Hardcover Book Frame */}
      <div className="book-3d-stage relative w-full">
        {/* Soft table shadow beneath open book */}
        <div
          aria-hidden="true"
          className="absolute -bottom-4 left-4 right-4 h-7 rounded-[100%] bg-[#795747]/22 blur-md pointer-events-none"
        />

        {/* Dusty Pink Hardcover Outer Binding */}
        <div className="book-fabric-cover relative rounded-[12px] p-2 sm:p-3.5 shadow-[0_20px_42px_-16px_rgba(121,87,71,0.42)] border border-[#884355]/30">
          {/* Stacked paper edge thickness */}
          <div className="relative bg-[#E8DBC4] rounded-[8px] p-[3px] sm:p-[5px] shadow-inner">
            {/* Desktop Two-Page Spread / Mobile Single Page */}
            <div className="relative grid grid-cols-1 md:grid-cols-2 min-h-[520px] sm:min-h-[560px] md:h-[580px] rounded-[6px] overflow-hidden bg-[#FFF9EE]">
              {/* Left Page (always visible on desktop, or when mobileSide === 0) */}
              {(!isMobile || mobileSide === 0) && (
                <div className="book-page-paper page-scroll-area relative h-full overflow-y-auto overflow-x-hidden p-5 sm:p-8 md:border-r md:border-[#795747]/15">
                  <div
                    aria-hidden="true"
                    className="hidden md:block pointer-events-none absolute inset-0 book-spine-shadow-left z-10"
                  />
                  <div className="relative z-20 h-full flex flex-col">
                    {activeSpread.leftPage}
                  </div>
                </div>
              )}

              {/* Right Page (always visible on desktop, or when mobileSide === 1) */}
              {(!isMobile || mobileSide === 1) && (
                <div className="book-page-paper page-scroll-area relative h-full overflow-y-auto overflow-x-hidden p-5 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="hidden md:block pointer-events-none absolute inset-0 book-spine-shadow-right z-10"
                  />
                  <div className="relative z-20 h-full flex flex-col">
                    {activeSpread.rightPage}
                  </div>

                  {/* Subtle Draggable/Clickable Corner Curl Hint */}
                  {canGoNext && (
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Turn to next page"
                      className="hidden sm:block absolute bottom-0 right-0 w-10 h-10 z-30 cursor-pointer group"
                    >
                      <span className="block w-full h-full bg-gradient-to-tl from-[#E2D3B8] via-[#F8EFDC] to-transparent opacity-70 group-hover:opacity-100 transition-opacity rounded-tl-[10px]" />
                    </button>
                  )}
                </div>
              )}

              {/* Animated 3D Turning Page Leaf Overlay */}
              {flipDirection && (
                <div
                  ref={flipLeafRef}
                  style={{
                    transformOrigin: isMobile ? 'left center' : 'left center',
                  }}
                  className={`book-3d-leaf pointer-events-none absolute top-0 bottom-0 z-40 ${
                    isMobile ? 'left-0 right-0' : 'left-1/2 right-0'
                  }`}
                >
                  <div className="book-leaf-face book-page-paper absolute inset-0 border-l border-[#795747]/20 shadow-[-8px_0_24px_rgba(121,87,71,0.22)]" />
                  <div className="book-leaf-face-back book-page-paper absolute inset-0 border-r border-[#795747]/20 shadow-[8px_0_24px_rgba(121,87,71,0.22)]" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Page Navigation Controls */}
      <div className="mt-4 sm:mt-5 flex items-center justify-between w-full max-w-[420px] px-2">
        <button
          type="button"
          onClick={goPrev}
          disabled={!canGoPrev}
          aria-label="Previous page"
          className="inline-flex items-center gap-1.5 px-4 py-2 font-ui text-[12px] tracking-[0.14em] uppercase text-[#795747] hover:text-[#884355] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <span className="font-handwritten text-[20px] text-[#795747]/80">
          Page {currentStep + 1} of {totalSteps}
        </span>

        <button
          type="button"
          onClick={goNext}
          disabled={!canGoNext}
          aria-label="Next page"
          className="inline-flex items-center gap-1.5 px-4 py-2 font-ui text-[12px] tracking-[0.14em] uppercase text-[#795747] hover:text-[#884355] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
