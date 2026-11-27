import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import invitationConfig from '../../config/invitation';
import MemoryGallery from '../MemoryGallery/MemoryGallery';
import {
  InteractiveButterfly,
  InteractiveFlower,
  SparkleStar,
} from '../Illustrations/StorybookIllustrations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { SoundEngine } from '../../hooks/useSoundEngine';

interface ChapterTwoProps {
  isActive: boolean;
  soundEngine: SoundEngine;
}

export function ChapterTwoLeft({ isActive, soundEngine }: ChapterTwoProps) {
  const { chapters } = invitationConfig;
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ch2-left-anim',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.12, ease: 'power2.out', delay: 0.15 }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [isActive, reducedMotion]);

  return (
    <div ref={rootRef} className="relative h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <span className="font-ui text-[10px] tracking-[0.22em] uppercase text-[#A9B79A] font-semibold">
            CHAPTER THREE
          </span>
          <InteractiveButterfly size={32} color="#AABED4" onInteract={soundEngine.playChime} />
        </div>

        <h2 className="ch2-left-anim font-storybook text-[28px] sm:text-[34px] text-[#884355] leading-tight mt-2">
          {chapters.two.title}
        </h2>
        <p className="ch2-left-anim font-literary italic text-[17px] sm:text-[19px] text-[#795747]/90 leading-relaxed mt-2">
          {chapters.two.subtitle}
        </p>
      </div>

      {/* Optional 12-Month Milestone Strip */}
      {chapters.two.showTwelveMonthTimeline ? (
        <div className="ch2-left-anim my-4 bg-[#F8EFDC]/65 border border-dashed border-[#795747]/25 p-3 sm:p-4">
          <p className="font-ui text-[10px] tracking-[0.2em] uppercase text-[#884355] mb-2.5">
            TWELVE LITTLE MONTHS
          </p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
            {chapters.two.twelveMonths.map((item) => (
              <div key={item.month} className="flex items-baseline gap-1.5 text-left">
                <span className="font-ui text-[10px] font-semibold text-[#D99BA6]">
                  {item.month}
                </span>
                <span className="font-handwritten text-[16px] text-[#795747] leading-tight">
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="my-6 flex justify-center">
          <InteractiveFlower size={54} petalColor="#D99BA6" onInteract={soundEngine.playChime} />
        </div>
      )}

      <div className="flex items-center justify-between pt-1">
        <p className="font-handwritten text-[19px] text-[#884355]/80">
          Tap any Polaroid to peek closer ↗
        </p>
        <SparkleStar size={20} onInteract={soundEngine.playChime} />
      </div>
    </div>
  );
}

export function ChapterTwoRight({ isActive, soundEngine }: ChapterTwoProps) {
  const { chapters } = invitationConfig;
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ch2-scrap-item',
        { opacity: 0, y: 20, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: 'back.out(1.2)',
          delay: 0.2,
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [isActive, reducedMotion]);

  return (
    <div ref={rootRef} className="relative h-full flex flex-col justify-center">
      <MemoryGallery photos={chapters.two.photos} soundEngine={soundEngine} />
    </div>
  );
}
