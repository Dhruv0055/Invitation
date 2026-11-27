import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import invitationConfig from '../../config/invitation';
import {
  InteractiveButterfly,
  InteractiveFlower,
  SparkleStar,
  TeddyBearIllustration,
  WatercolorMoonAndClouds,
} from '../Illustrations/StorybookIllustrations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { SoundEngine } from '../../hooks/useSoundEngine';

interface ChapterOneProps {
  isActive: boolean;
  soundEngine: SoundEngine;
}

export function ChapterOneLeft({ isActive, soundEngine }: ChapterOneProps) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ch1-story-line',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.14, ease: 'power2.out', delay: 0.15 }
      );
      gsap.fromTo(
        '.ch1-grow-flower',
        { scaleY: 0, transformOrigin: 'bottom center' },
        { scaleY: 1, duration: 0.85, stagger: 0.15, ease: 'back.out(1.4)', delay: 0.25 }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [isActive, reducedMotion]);

  const { chapters } = invitationConfig;

  return (
    <div ref={rootRef} className="relative h-full flex flex-col justify-between">
      {/* Night Sky Illustration */}
      <div className="relative flex flex-col items-center">
        <div className="flex items-center justify-between w-full px-2">
          <SparkleStar size={20} onInteract={soundEngine.playChime} />
          <InteractiveButterfly size={32} onInteract={soundEngine.playChime} />
          <SparkleStar size={22} onInteract={soundEngine.playChime} />
        </div>

        <WatercolorMoonAndClouds className="w-48 sm:w-56 -mt-2" />

        <div className="-mt-4">
          <TeddyBearIllustration
            variant="sleeping"
            size={112}
            onInteract={soundEngine.playChime}
          />
        </div>
      </div>

      {/* Story Heading & Illustrated Drop-Cap Paragraph */}
      <div className="text-center px-1 sm:px-3 my-2">
        <h2 className="ch1-story-line font-storybook text-[26px] sm:text-[32px] text-[#884355] leading-tight">
          {chapters.one.title}
        </h2>
        <p className="ch1-story-line font-literary text-[17px] sm:text-[19px] text-[#795747] leading-[1.65] mt-3 text-left sm:text-center">
          <span className="font-storybook float-left text-[44px] leading-[0.82] pr-2 pt-1 text-[#D99BA6]">
            {chapters.one.story.charAt(0)}
          </span>
          {chapters.one.story.slice(1)}
        </p>
      </div>

      {/* Delicate Floral Ground */}
      <div className="flex items-end justify-around pt-2">
        <div className="ch1-grow-flower">
          <InteractiveFlower size={34} petalColor="#D99BA6" onInteract={soundEngine.playChime} />
        </div>
        <div className="ch1-grow-flower">
          <InteractiveFlower size={28} petalColor="#E9C779" onInteract={soundEngine.playChime} />
        </div>
        <div className="ch1-grow-flower">
          <InteractiveFlower size={34} petalColor="#AABED4" onInteract={soundEngine.playChime} />
        </div>
      </div>
    </div>
  );
}

export function ChapterOneRight({ isActive, soundEngine }: ChapterOneProps) {
  const { celebrant, chapters } = invitationConfig;

  return (
    <div className="relative h-full flex flex-col items-center justify-center text-center py-2">
      <div className="absolute top-1 right-2">
        <SparkleStar size={20} onInteract={soundEngine.playChime} />
      </div>

      {/* Hand-drawn Photo Frame with Polaroid Developing Animation */}
      <div className="relative bg-[#FFF9EE] p-3 pb-7 border-2 border-dashed border-[#D99BA6]/65 shadow-[0_10px_24px_-12px_rgba(121,87,71,0.3)] -rotate-1 max-w-[235px] sm:max-w-[260px] w-full">
        {/* Washi tape */}
        <div
          aria-hidden="true"
          className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#A9B79A]/55 -rotate-2"
        />

        <div className="aspect-[4/4.6] w-full overflow-hidden bg-[#F8EFDC] border border-[#795747]/15">
          <img
            src={chapters.one.photoSrc}
            alt={chapters.one.photoAlt}
            loading="lazy"
            className={`w-full h-full object-cover ${isActive ? 'polaroid-develop' : ''}`}
          />
        </div>

        <p className="font-handwritten text-[22px] sm:text-[24px] text-[#795747] mt-3 leading-none">
          {chapters.one.birthAnnotation}
        </p>
      </div>

      <h3 className="font-literary italic text-[36px] sm:text-[44px] text-[#884355] mt-6 leading-none">
        {celebrant.name}
      </h3>
      <p className="font-ui text-[11px] tracking-[0.22em] uppercase text-[#795747]/70 mt-2">
        {celebrant.parentsNames}
      </p>
    </div>
  );
}
