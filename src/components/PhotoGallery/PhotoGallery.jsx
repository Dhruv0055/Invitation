import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import invitationConfig from '../../config/invitation';
import { EditorialDivider } from '../common/Ornaments';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function PhotoGallery() {
  const { gallery } = invitationConfig;
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.polaroid-item');

      cards.forEach((card, index) => {
        const targetRotation = Number(card.dataset.rotation || 0);
        const startRotation = targetRotation + (index % 2 === 0 ? -4 : 4);
        const caption = card.querySelector('.polaroid-caption');

        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 42,
            rotation: startRotation,
          },
          {
            opacity: 1,
            y: 0,
            rotation: targetRotation,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );

        if (caption) {
          gsap.fromTo(
            caption,
            { clipPath: 'inset(0 100% 0 0)', opacity: 0.2 },
            {
              clipPath: 'inset(0 0% 0 0)',
              opacity: 1,
              duration: 0.9,
              delay: 0.25,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }

        // Subtle desktop parallax
        if (window.innerWidth >= 768) {
          gsap.to(card, {
            yPercent: index % 2 === 0 ? -6 : 6,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  if (!gallery?.photos?.length) return null;

  // Organic asymmetrical offsets so it never looks like a rigid 3-col grid
  const layoutClasses = [
    'md:col-span-6 md:justify-self-start md:mt-0',
    'md:col-span-6 md:justify-self-end md:mt-20',
    'md:col-span-6 md:justify-self-center md:mt-6',
    'md:col-span-6 md:justify-self-start md:mt-24',
    'md:col-span-12 md:justify-self-center md:mt-8',
  ];

  return (
    <section
      ref={sectionRef}
      aria-label="Moments and Memories"
      className="relative w-full max-w-[960px] mx-auto px-5 sm:px-8 py-20 sm:py-28"
    >
      <div className="text-center max-w-lg mx-auto mb-14 sm:mb-20">
        <p className="font-functional text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#B49665] mb-3">
          MEMORIES
        </p>
        <h2 className="font-editorial text-[34px] sm:text-[48px] leading-[1.12] text-[#721F32] font-normal">
          {gallery.heading}
        </h2>
        <EditorialDivider className="mt-6" />
      </div>

      {/* Organic Scrapbook Composition */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-14 md:gap-x-10 items-start">
        {gallery.photos.map((photo, idx) => (
          <figure
            key={photo.id || idx}
            data-rotation={photo.rotation ?? 0}
            style={
              reducedMotion
                ? { transform: `rotate(${photo.rotation ?? 0}deg)` }
                : undefined
            }
            className={`polaroid-item relative w-full max-w-[290px] sm:max-w-[320px] mx-auto md:mx-0 bg-[#FBF7F0] p-3.5 pb-7 sm:p-4 sm:pb-8 border border-[#B49665]/30 shadow-[0_14px_32px_-16px_rgba(48,39,32,0.28)] ${
              layoutClasses[idx % layoutClasses.length]
            }`}
          >
            {/* Washi / Masking Tape Detail */}
            <div
              aria-hidden="true"
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#E6D9C5]/80 border-x border-[#B49665]/20 shadow-[0_1px_2px_rgba(48,39,32,0.08)]"
              style={{
                transform: `translateX(-50%) rotate(${idx % 2 === 0 ? -2.5 : 2.2}deg)`,
              }}
            />

            {/* Photograph Frame */}
            <div className="relative w-full aspect-[4/4.6] overflow-hidden bg-[#EAE0D0] border border-[#302720]/10">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover sepia-[0.08] contrast-[0.98]"
              />
            </div>

            {/* Handwritten Caption + Year */}
            <figcaption className="mt-4 px-1 flex items-baseline justify-between gap-2">
              <span className="polaroid-caption font-handwritten text-[24px] sm:text-[27px] leading-tight text-[#302720]">
                {photo.caption}
              </span>
              {photo.year && (
                <span className="font-functional text-[10px] tracking-[0.2em] text-[#B49665] shrink-0">
                  {photo.year}
                </span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
