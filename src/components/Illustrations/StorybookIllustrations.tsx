import { useRef, useState } from 'react';
import gsap from 'gsap';

interface InteractiveProps {
  onInteract?: () => void;
  className?: string;
}

export function FloralCornerOrnament({
  position = 'top-left',
  color = '#E9C779',
  className = '',
}: {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  color?: string;
  className?: string;
}) {
  const transforms: Record<string, string> = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: transforms[position] }}
    >
      <path
        d="M3 32C3 14 14 3 32 3"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
      <path
        d="M8 22C8 13 13 8 22 8"
        stroke={color}
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />
      <path
        d="M11 11C13 7 17 7 17 11C17 14 13 14 11 11Z"
        fill="#D99BA6"
        fillOpacity="0.45"
        stroke={color}
        strokeWidth="0.8"
      />
      <circle cx="8" cy="8" r="2" fill={color} fillOpacity="0.85" />
    </svg>
  );
}

export function SparkleStar({
  size = 24,
  onInteract,
  className = '',
}: InteractiveProps & { size?: number }) {
  const starRef = useRef<SVGSVGElement>(null);

  const handleTap = () => {
    onInteract?.();
    if (!starRef.current) return;
    gsap.fromTo(
      starRef.current,
      { scale: 1, rotation: 0 },
      {
        scale: 1.4,
        rotation: 24,
        duration: 0.25,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out',
      }
    );
  };

  return (
    <button
      type="button"
      onClick={handleTap}
      aria-label="Sparkle star"
      className={`inline-flex items-center justify-center cursor-pointer focus:outline-none ${className}`}
    >
      <svg
        ref={starRef}
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
      >
        <path
          className="draw-star-path"
          d="M14 2L16.8 10.6L25.5 11.2L18.6 16.6L21 25.2L14 20.2L7 25.2L9.4 16.6L2.5 11.2L11.2 10.6L14 2Z"
          fill="#E9C779"
          fillOpacity="0.72"
          stroke="#795747"
          strokeWidth="1"
          strokeLinejoin="round"
          strokeOpacity="0.55"
        />
      </svg>
    </button>
  );
}

export function InteractiveButterfly({
  color = '#D99BA6',
  accent = '#E9C779',
  size = 38,
  onInteract,
  className = '',
}: InteractiveProps & { color?: string; accent?: string; size?: number }) {
  const wrapRef = useRef<HTMLButtonElement>(null);
  const leftWingRef = useRef<SVGGElement>(null);
  const rightWingRef = useRef<SVGGElement>(null);

  const handleFlutter = () => {
    onInteract?.();
    if (!wrapRef.current || !leftWingRef.current || !rightWingRef.current) return;

    gsap.to([leftWingRef.current, rightWingRef.current], {
      scaleX: 0.35,
      duration: 0.14,
      yoyo: true,
      repeat: 5,
      ease: 'sine.inOut',
    });

    gsap.to(wrapRef.current, {
      y: -18,
      x: 12,
      rotation: 8,
      duration: 0.55,
      yoyo: true,
      repeat: 1,
      ease: 'power1.inOut',
    });
  };

  return (
    <button
      ref={wrapRef}
      type="button"
      onClick={handleFlutter}
      aria-label="Tap butterfly to flutter"
      className={`inline-flex items-center justify-center cursor-pointer focus:outline-none ${className}`}
    >
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <g ref={leftWingRef} style={{ transformOrigin: '24px 24px' }}>
          <path
            d="M23 23C17 11 5 11 7 21C8 27 16 27 23 25Z"
            fill={color}
            fillOpacity="0.82"
            stroke="#795747"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          <path
            d="M23 26C16 27 10 34 14 39C18 42 22 35 23 28Z"
            fill={accent}
            fillOpacity="0.68"
            stroke="#795747"
            strokeWidth="0.9"
            strokeOpacity="0.55"
          />
        </g>
        <g ref={rightWingRef} style={{ transformOrigin: '24px 24px' }}>
          <path
            d="M25 23C31 11 43 11 41 21C40 27 32 27 25 25Z"
            fill={color}
            fillOpacity="0.82"
            stroke="#795747"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          <path
            d="M25 26C32 27 38 34 34 39C30 42 26 35 25 28Z"
            fill={accent}
            fillOpacity="0.68"
            stroke="#795747"
            strokeWidth="0.9"
            strokeOpacity="0.55"
          />
        </g>
        <line
          x1="24"
          y1="17"
          x2="24"
          y2="34"
          stroke="#795747"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M24 17C22 13 20 12 19 12M24 17C26 13 28 12 29 12"
          stroke="#795747"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}

export function InteractiveFlower({
  size = 44,
  petalColor = '#D99BA6',
  onInteract,
  className = '',
}: InteractiveProps & { size?: number; petalColor?: string }) {
  const petalsRef = useRef<SVGGElement>(null);
  const [bloomed, setBloomed] = useState(false);

  const handleBloom = () => {
    onInteract?.();
    setBloomed((prev) => !prev);
    if (!petalsRef.current) return;
    gsap.fromTo(
      petalsRef.current,
      { scale: 0.85, rotation: -8 },
      { scale: bloomed ? 1 : 1.15, rotation: 0, duration: 0.45, ease: 'back.out(1.7)' }
    );
  };

  return (
    <button
      type="button"
      onClick={handleBloom}
      aria-label="Tap flower to unfold petals"
      className={`inline-flex items-center justify-center cursor-pointer focus:outline-none ${className}`}
    >
      <svg width={size} height={size * 1.2} viewBox="0 0 48 58" fill="none">
        <path
          d="M24 54C24 44 23 36 24 24"
          stroke="#A9B79A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M24 42C18 40 14 36 16 33C19 32 23 36 24 42Z"
          fill="#A9B79A"
          fillOpacity="0.8"
          stroke="#795747"
          strokeWidth="0.8"
          strokeOpacity="0.5"
        />
        <path
          d="M24 38C30 35 34 31 32 28C29 27 25 32 24 38Z"
          fill="#A9B79A"
          fillOpacity="0.8"
          stroke="#795747"
          strokeWidth="0.8"
          strokeOpacity="0.5"
        />
        <g ref={petalsRef} style={{ transformOrigin: '24px 20px' }}>
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cx="24"
              cy="12"
              rx="5.5"
              ry="8"
              fill={petalColor}
              fillOpacity="0.82"
              stroke="#795747"
              strokeWidth="0.8"
              strokeOpacity="0.45"
              transform={`rotate(${angle} 24 20)`}
            />
          ))}
          <circle
            cx="24"
            cy="20"
            r="5"
            fill="#E9C779"
            stroke="#795747"
            strokeWidth="0.8"
            strokeOpacity="0.5"
          />
        </g>
      </svg>
    </button>
  );
}

export function WatercolorMoonAndClouds({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 115"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Watercolor Moon */}
      <circle cx="110" cy="48" r="28" fill="#E9C779" fillOpacity="0.22" />
      <path
        d="M116 24C101 25 91 37 92 52C93 66 105 76 119 75C108 71 102 61 102 49C102 38 107 29 116 24Z"
        fill="#E9C779"
        fillOpacity="0.88"
        stroke="#795747"
        strokeWidth="1.1"
        strokeOpacity="0.55"
      />
      {/* Drifting Clouds */}
      <g className="cloud-drift">
        <path
          d="M24 68C24 62 30 57 36 58C39 51 48 49 54 54C60 53 66 57 66 64C69 65 70 72 64 73H28C23 73 22 69 24 68Z"
          fill="#AABED4"
          fillOpacity="0.48"
          stroke="#795747"
          strokeWidth="0.9"
          strokeOpacity="0.4"
        />
      </g>
      <g className="cloud-drift" style={{ animationDelay: '-4s' }}>
        <path
          d="M148 55C148 50 153 46 158 47C161 41 169 40 174 44C179 43 185 47 185 52C188 53 188 59 183 60H152C147 60 146 56 148 55Z"
          fill="#AABED4"
          fillOpacity="0.45"
          stroke="#795747"
          strokeWidth="0.9"
          strokeOpacity="0.4"
        />
      </g>
    </svg>
  );
}

export function TeddyBearIllustration({
  variant = 'waving',
  size = 128,
  onInteract,
  className = '',
}: InteractiveProps & { variant?: 'waving' | 'sleeping' | 'balloon'; size?: number }) {
  const rightArmRef = useRef<SVGGElement>(null);

  const handleWave = () => {
    onInteract?.();
    if (!rightArmRef.current) return;
    gsap.fromTo(
      rightArmRef.current,
      { rotation: 0 },
      {
        rotation: -28,
        duration: 0.22,
        yoyo: true,
        repeat: 3,
        ease: 'sine.inOut',
      }
    );
  };

  return (
    <button
      type="button"
      onClick={handleWave}
      aria-label="Tap teddy bear to wave"
      className={`inline-flex items-center justify-center cursor-pointer focus:outline-none ${className}`}
    >
      <svg
        width={size}
        height={variant === 'balloon' ? size * 1.35 : size}
        viewBox={variant === 'balloon' ? '0 0 140 190' : '0 0 140 140'}
        fill="none"
        className={variant === 'sleeping' ? 'bear-breathe' : ''}
      >
        {variant === 'balloon' && (
          <g>
            {/* Balloon String */}
            <path
              d="M104 68C102 88 106 105 103 122"
              stroke="#795747"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            {/* Dusty Pink Watercolor Balloon */}
            <ellipse
              cx="104"
              cy="40"
              rx="22"
              ry="27"
              fill="#D99BA6"
              fillOpacity="0.82"
              stroke="#795747"
              strokeWidth="1.1"
              strokeOpacity="0.6"
            />
            <path
              d="M95 25C92 31 92 38 94 43"
              stroke="#FFF9EE"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeOpacity="0.6"
            />
            <polygon points="104,67 100,72 108,72" fill="#D99BA6" />
          </g>
        )}

        <g transform={variant === 'balloon' ? 'translate(0, 52)' : ''}>
          {/* Ears */}
          <circle cx="46" cy="36" r="12" fill="#C79F7F" stroke="#795747" strokeWidth="1.2" />
          <circle cx="46" cy="36" r="6" fill="#E8C6B0" />
          <circle cx="94" cy="36" r="12" fill="#C79F7F" stroke="#795747" strokeWidth="1.2" />
          <circle cx="94" cy="36" r="6" fill="#E8C6B0" />

          {/* Body */}
          <ellipse cx="70" cy="96" rx="28" ry="30" fill="#CFA98A" stroke="#795747" strokeWidth="1.2" />
          <ellipse cx="70" cy="98" rx="17" ry="20" fill="#EFE0CE" />

          {/* Left Arm */}
          <ellipse
            cx="41"
            cy="92"
            rx="9"
            ry="16"
            transform="rotate(24 41 92)"
            fill="#C79F7F"
            stroke="#795747"
            strokeWidth="1.2"
          />

          {/* Independently Animatable Right Arm */}
          <g ref={rightArmRef} style={{ transformOrigin: '92px 82px' }}>
            <ellipse
              cx="99"
              cy="92"
              rx="9"
              ry="16"
              transform="rotate(-24 99 92)"
              fill="#C79F7F"
              stroke="#795747"
              strokeWidth="1.2"
            />
          </g>

          {/* Feet */}
          <ellipse cx="52" cy="124" rx="11" ry="8" fill="#C79F7F" stroke="#795747" strokeWidth="1.2" />
          <ellipse cx="88" cy="124" rx="11" ry="8" fill="#C79F7F" stroke="#795747" strokeWidth="1.2" />

          {/* Head */}
          <circle cx="70" cy="54" r="24" fill="#CFA98A" stroke="#795747" strokeWidth="1.2" />
          {/* Muzzle */}
          <ellipse cx="70" cy="61" rx="11" ry="8.5" fill="#EFE0CE" />
          <ellipse cx="70" cy="57" rx="4" ry="2.8" fill="#795747" />
          <path
            d="M66 63C68 65 72 65 74 63"
            stroke="#795747"
            strokeWidth="1.1"
            strokeLinecap="round"
          />

          {/* Eyes (sleeping vs awake) */}
          {variant === 'sleeping' ? (
            <>
              <path d="M57 50C59 52 62 52 64 50" stroke="#795747" strokeWidth="1.3" strokeLinecap="round" />
              <path d="M76 50C78 52 81 52 83 50" stroke="#795747" strokeWidth="1.3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="60" cy="49" r="2.3" fill="#795747" />
              <circle cx="80" cy="49" r="2.3" fill="#795747" />
              <circle cx="55" cy="56" r="3.5" fill="#D99BA6" fillOpacity="0.55" />
              <circle cx="85" cy="56" r="3.5" fill="#D99BA6" fillOpacity="0.55" />
            </>
          )}

          {/* Soft Sage / Dusty Pink Bow */}
          <path
            d="M70 76L61 71V81L70 76ZM70 76L79 71V81L70 76Z"
            fill="#D99BA6"
            stroke="#795747"
            strokeWidth="0.9"
          />
          <circle cx="70" cy="76" r="2.5" fill="#884355" />
        </g>
      </svg>
    </button>
  );
}

export function BuntingBanner({ className = '' }: { className?: string }) {
  const colors = ['#D99BA6', '#E9C779', '#A9B79A', '#AABED4', '#D99BA6', '#E9C779'];
  return (
    <svg viewBox="0 0 320 44" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 6Q160 28 314 6"
        stroke="#795747"
        strokeWidth="1.1"
        strokeOpacity="0.5"
      />
      {colors.map((c, idx) => {
        const x = 32 + idx * 48;
        const y = 11 + Math.sin(((idx + 0.5) / colors.length) * Math.PI) * 7;
        return (
          <polygon
            key={idx}
            points={`${x - 14},${y} ${x + 14},${y + 1} ${x},${y + 24}`}
            fill={c}
            fillOpacity="0.78"
            stroke="#795747"
            strokeWidth="0.8"
            strokeOpacity="0.45"
          />
        );
      })}
    </svg>
  );
}
