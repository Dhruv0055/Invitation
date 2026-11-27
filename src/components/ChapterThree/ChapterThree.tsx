import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import invitationConfig from '../../config/invitation';
import PopupCake from '../PopupCake/PopupCake';
import {
  BuntingBanner,
  InteractiveFlower,
  SparkleStar,
} from '../Illustrations/StorybookIllustrations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { SoundEngine } from '../../hooks/useSoundEngine';

interface ChapterThreeProps {
  isActive: boolean;
  soundEngine: SoundEngine;
}

export function ChapterThreeLeft({ isActive, soundEngine }: ChapterThreeProps) {
  const { chapters } = invitationConfig;
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ch3-pop-num',
        { scale: 0.72, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.6)', delay: 0.15 }
      );
      gsap.fromTo(
        '.ch3-balloon',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: 'power2.out', delay: 0.25 }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [isActive, reducedMotion]);

  return (
    <div ref={rootRef} className="relative h-full flex flex-col items-center justify-between text-center py-2">
      <BuntingBanner className="w-60 sm:w-72" />

      <div className="relative my-2 flex flex-col items-center">
        <p className="font-handwritten text-[24px] sm:text-[28px] text-[#795747]">
          {chapters.three.leadIn}
        </p>

        {/* Oversized Artistic Number 1 Decorated with Flowers & Stars */}
        <div className="ch3-pop-num relative flex items-center justify-center my-1">
          <div className="absolute -left-8 top-3">
            <InteractiveFlower size={34} petalColor="#D99BA6" onInteract={soundEngine.playChime} />
          </div>
          <span className="font-storybook text-[128px] sm:text-[156px] leading-[0.88] text-[#D99BA6] drop-shadow-[3px_4px_0px_rgba(121,87,71,0.18)] select-none">
            1
          </span>
          <div className="absolute -right-7 top-4">
            <SparkleStar size={26} onInteract={soundEngine.playChime} />
          </div>
          <div className="absolute -right-8 bottom-3">
            <InteractiveFlower size={30} petalColor="#E9C779" onInteract={soundEngine.playChime} />
          </div>
        </div>

        <h2 className="font-storybook text-[32px] sm:text-[40px] text-[#884355] leading-tight mt-2">
          {chapters.three.headline}
        </h2>
      </div>

      {/* Interactive Paper Balloons */}
      <div className="flex items-center justify-center gap-6 pb-1">
        <button
          type="button"
          onClick={() => soundEngine.playChime()}
          aria-label="Tap balloon"
          className="ch3-balloon cursor-pointer hover:-translate-y-1 transition-transform"
        >
          <svg width="36" height="54" viewBox="0 0 36 54" fill="none">
            <ellipse cx="18" cy="18" rx="14" ry="17" fill="#AABED4" fillOpacity="0.82" stroke="#795747" strokeWidth="1" />
            <path d="M18 35C17 42 20 47 18 53" stroke="#795747" strokeWidth="0.9" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => soundEngine.playChime()}
          aria-label="Tap balloon"
          className="ch3-balloon cursor-pointer hover:-translate-y-1 transition-transform"
        >
          <svg width="36" height="54" viewBox="0 0 36 54" fill="none">
            <ellipse cx="18" cy="18" rx="14" ry="17" fill="#E9C779" fillOpacity="0.82" stroke="#795747" strokeWidth="1" />
            <path d="M18 35C17 42 20 47 18 53" stroke="#795747" strokeWidth="0.9" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export function ChapterThreeRight({ isActive, soundEngine }: ChapterThreeProps) {
  return (
    <div className="relative h-full flex flex-col items-center justify-center py-2">
      <div className="w-full flex justify-between px-2 mb-1">
        <SparkleStar size={18} onInteract={soundEngine.playChime} />
        <SparkleStar size={20} onInteract={soundEngine.playChime} />
      </div>

      <PopupCake isActive={isActive} soundEngine={soundEngine} />
    </div>
  );
}
