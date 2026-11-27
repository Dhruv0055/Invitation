import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import invitationConfig from '../../config/invitation';
import {
  FloralCornerOrnament,
  InteractiveButterfly,
  InteractiveFlower,
  SparkleStar,
  TeddyBearIllustration,
} from '../Illustrations/StorybookIllustrations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { SoundEngine } from '../../hooks/useSoundEngine';

interface BookCoverProps {
  onOpenComplete: () => void;
  soundEngine: SoundEngine;
}

export default function BookCover({ onOpenComplete, soundEngine }: BookCoverProps) {
  const { celebrant, cover } = invitationConfig;
  const reducedMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);
  const openingLockRef = useRef(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const coverLeafRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(decorRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 })
        .fromTo(
          bookRef.current,
          { opacity: 0, y: 26, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.85 },
          '-=0.35'
        )
        .fromTo(
          ribbonRef.current,
          { scaleY: 0.92, opacity: 0.7 },
          { scaleY: 1, opacity: 1, duration: 0.5 },
          '-=0.4'
        )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.55 },
          '-=0.3'
        )
        .fromTo(
          promptRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.45 },
          '-=0.2'
        );
    }, stageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleOpenBook = () => {
    if (openingLockRef.current) return;
    openingLockRef.current = true;
    setIsOpening(true);

    soundEngine.startMusic();
    soundEngine.playRibbon();

    if (reducedMotion) {
      gsap.to(stageRef.current, {
        opacity: 0,
        duration: 0.45,
        onComplete: onOpenComplete,
      });
      return;
    }

    const tl = gsap.timeline({
      onComplete: onOpenComplete,
    });

    // 1. Untie and slide satin ribbon away
    tl.to(promptRef.current, { opacity: 0, duration: 0.3 })
      .to(
        ribbonRef.current,
        {
          x: 90,
          opacity: 0,
          scaleX: 0.8,
          duration: 0.65,
          ease: 'power2.inOut',
        },
        0.05
      )
      // 2. Rotate hardcover physically around left spine
      .to(
        coverLeafRef.current,
        {
          rotateY: -148,
          duration: 1.25,
          ease: 'power2.inOut',
          onStart: () => {
            soundEngine.playCoverOpen();
          },
        },
        0.45
      )
      // 3. Expand book slightly into reading scale & crossfade into spread
      .to(
        bookRef.current,
        {
          scale: 1.06,
          duration: 0.75,
          ease: 'power2.out',
        },
        1.1
      )
      .to(
        stageRef.current,
        {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.inOut',
        },
        1.6
      );
  };

  return (
    <section
      ref={stageRef}
      aria-label="The Little Storybook Cover"
      className="storybook-table-surface safe-area-pad relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden px-4 py-8"
    >
      <div className="paper-fiber-overlay absolute inset-0 z-0" aria-hidden="true" />

      {/* Subtle Nursery Table Decorations Around the Book */}
      <div
        ref={decorRef}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        <div className="pointer-events-auto absolute top-6 left-6 sm:top-12 sm:left-14 opacity-80">
          <InteractiveFlower size={42} petalColor="#D99BA6" onInteract={soundEngine.playChime} />
        </div>
        <div className="pointer-events-auto absolute top-10 right-8 sm:top-16 sm:right-16 opacity-85">
          <SparkleStar size={24} onInteract={soundEngine.playChime} />
        </div>
        <div className="pointer-events-auto hidden sm:block absolute bottom-14 left-16 opacity-80">
          <InteractiveButterfly size={38} onInteract={soundEngine.playChime} />
        </div>
        <div className="pointer-events-auto absolute bottom-8 right-6 sm:bottom-12 sm:right-16 opacity-80">
          <InteractiveFlower size={38} petalColor="#E9C779" onInteract={soundEngine.playChime} />
        </div>
      </div>

      {/* Physical Hardcover Storybook */}
      <div
        ref={bookRef}
        className="book-3d-stage relative z-20 w-[280px] xs:w-[304px] sm:w-[360px] aspect-[3/4] mx-auto select-none"
      >
        {/* Natural Table Shadow */}
        <div
          aria-hidden="true"
          className="absolute -bottom-5 left-4 right-2 h-8 rounded-[100%] bg-[#795747]/25 blur-md pointer-events-none"
        />

        {/* Inner Cream Paper Stack Base (visible when cover swings open) */}
        <div className="book-page-paper absolute inset-y-[6px] left-[10px] right-0 rounded-r-[10px] border border-[#795747]/20 shadow-inner flex flex-col items-center justify-center p-6 text-center">
          <div className="absolute right-0 top-1 bottom-1 w-2.5 bg-gradient-to-l from-[#E2D4BC] to-[#FFF9EE] border-l border-[#795747]/15 rounded-r-[8px]" />
          <p className="font-handwritten text-2xl text-[#884355]/75">
            {cover.eyebrow}
          </p>
        </div>

        {/* 3D Rotating Hardcover Leaf */}
        <div
          ref={coverLeafRef}
          style={{ transformOrigin: 'left center' }}
          className="book-3d-leaf relative w-full h-full z-20"
        >
          {/* Front Cover Face */}
          <div className="book-leaf-face book-fabric-cover bg-[#D99BA6] absolute inset-0 rounded-l-[5px] rounded-r-[14px] shadow-[10px_14px_28px_-10px_rgba(121,87,71,0.42)] border border-[#884355]/45 overflow-hidden flex flex-col items-center justify-between px-6 py-7 sm:px-8 sm:py-8">
            {/* Book Spine Groove */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-5 sm:w-6 bg-gradient-to-r from-[#884355]/35 via-[#FFF9EE]/15 to-transparent border-r border-[#795747]/20"
            />

            {/* Antique Gold Decorative Border + Floral Corners */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 sm:inset-4 border border-[#E9C779]/75 rounded-r-[8px]"
            >
              <FloralCornerOrnament position="top-left" className="absolute -top-1 -left-1" />
              <FloralCornerOrnament position="top-right" className="absolute -top-1 -right-1" />
              <FloralCornerOrnament position="bottom-left" className="absolute -bottom-1 -left-1" />
              <FloralCornerOrnament position="bottom-right" className="absolute -bottom-1 -right-1" />
            </div>

            {/* Cover Title Block */}
            <div ref={titleRef} className="relative z-10 text-center pl-2 pt-2">
              <p className="font-handwritten text-[21px] sm:text-[24px] text-[#884355] leading-none">
                {cover.eyebrow}
              </p>
              <h1 className="font-storybook text-[26px] sm:text-[32px] leading-[1.12] text-[#FFF9EE] font-semibold mt-2 drop-shadow-[0_1px_2px_rgba(136,67,85,0.45)]">
                {celebrant.name}
                {cover.titleSuffix}
              </h1>
            </div>

            {/* Center Cream Medallion with Illustrated Teddy Bear */}
            <div
              onClick={handleOpenBook}
              className="relative z-10 my-1 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#FFF9EE]/92 border-2 border-[#E9C779]/85 shadow-[inset_0_2px_8px_rgba(121,87,71,0.12)] flex items-center justify-center cursor-pointer"
            >
              <TeddyBearIllustration
                variant="waving"
                size={104}
                onInteract={() => {
                  soundEngine.playChime();
                }}
              />
            </div>

            {/* Subtitle */}
            <div className="relative z-10 text-center pl-2 pb-1">
              <p className="font-literary italic text-[18px] sm:text-[20px] text-[#884355] font-medium tracking-wide">
                {cover.subtitle}
              </p>
            </div>

            {/* Satin Ribbon Wrapped Vertically Across Cover */}
            <div
              ref={ribbonRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 right-8 sm:right-10 w-4 sm:w-5 bg-gradient-to-r from-[#FFF9EE]/85 via-[#F8EFDC] to-[#E6D6BC] border-x border-[#E9C779]/50 shadow-sm z-20"
            >
              {/* Satin Bow Accent */}
              <div className="absolute top-[74%] left-1/2 -translate-x-1/2 w-10 h-6 flex items-center justify-center">
                <span className="w-4 h-3.5 rounded-full bg-[#FFF9EE] border border-[#E9C779]/70 -rotate-12 -mr-1 shadow-xs" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F8EFDC] border border-[#E9C779]/80 z-10" />
                <span className="w-4 h-3.5 rounded-full bg-[#FFF9EE] border border-[#E9C779]/70 rotate-12 -ml-1 shadow-xs" />
              </div>
            </div>
          </div>

          {/* Inside Front Cover (visible as cover swings open) */}
          <div className="book-leaf-face-back absolute inset-0 rounded-l-[14px] rounded-r-[5px] bg-[#F8EFDC] border border-[#D99BA6]/40 shadow-inner" />
        </div>
      </div>

      {/* Opening Instruction */}
      <button
        ref={promptRef}
        type="button"
        onClick={handleOpenBook}
        disabled={isOpening}
        className="relative z-20 mt-8 sm:mt-10 px-6 py-2.5 font-ui text-[12px] sm:text-[13px] tracking-[0.2em] uppercase text-[#884355] hover:text-[#795747] border-b border-[#D99BA6] transition-colors cursor-pointer"
      >
        {cover.openPrompt}
      </button>
    </section>
  );
}
