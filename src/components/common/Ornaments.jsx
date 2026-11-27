import React from 'react';

export function CornerOrnament({ position = 'top-left', className = '' }) {
  const transforms = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: transforms[position] }}
    >
      <path
        d="M2 24V5C2 3.343 3.343 2 5 2H24"
        stroke="#B49665"
        strokeWidth="0.9"
        strokeOpacity="0.7"
      />
      <path
        d="M6 16V7.5C6 6.672 6.672 6 7.5 6H16"
        stroke="#B49665"
        strokeWidth="0.7"
        strokeOpacity="0.55"
      />
      <circle cx="6" cy="6" r="1.3" fill="#B49665" fillOpacity="0.75" />
    </svg>
  );
}

export function EditorialDivider({ className = '' }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] w-12 sm:w-16 bg-[#B49665]/55" />
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 1L9.8 6.2L15 8L9.8 9.8L8 15L6.2 9.8L1 8L6.2 6.2L8 1Z"
          stroke="#B49665"
          strokeWidth="0.85"
          fill="#B49665"
          fillOpacity="0.18"
        />
      </svg>
      <span className="h-[1px] w-12 sm:w-16 bg-[#B49665]/55" />
    </div>
  );
}

export function WaxSealSvg({ monogram = 'K', size = 84, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="waxBody" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#8C2B41" />
          <stop offset="55%" stopColor="#721F32" />
          <stop offset="100%" stopColor="#4A1220" />
        </radialGradient>
        <radialGradient id="waxInner" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#63192A" />
          <stop offset="100%" stopColor="#7C2237" />
        </radialGradient>
      </defs>

      {/* Organic hand-pressed outer wax rim */}
      <path
        d="M50 5C61 4.5 72 8 79.5 14.5C87.5 21.2 93.5 31 94.5 42.5C95.5 53.5 92.2 65.5 85 74.5C78 83.2 67.5 91.5 55.5 93.5C43.5 95.5 30.5 92 21.5 84.5C12.5 77 6.5 65.5 5.5 53C4.5 40.5 9.2 27.5 17.5 18.8C25.8 10 38.2 5.5 50 5Z"
        fill="url(#waxBody)"
      />

      {/* Subtle outer wax ridge */}
      <path
        d="M50 9.5C60 9.2 69.8 12.4 76.5 18.2C83.5 24.2 88.8 33 89.6 43.2C90.4 53 87.5 63.5 81 71.5C74.8 79.2 65.5 86.2 54.8 88C44.2 89.8 32.8 86.6 24.8 80C16.8 73.4 11.5 63.2 10.6 52.2C9.8 41.2 13.8 29.8 21.2 22C28.6 14.2 39.5 9.8 50 9.5Z"
        stroke="#9A3B50"
        strokeOpacity="0.45"
        strokeWidth="1.1"
      />

      {/* Recessed stamped inner circle */}
      <circle
        cx="50"
        cy="50"
        r="30.5"
        fill="url(#waxInner)"
        stroke="#B49665"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      <circle
        cx="50"
        cy="50"
        r="27"
        stroke="#430F1B"
        strokeOpacity="0.65"
        strokeWidth="0.8"
      />

      {/* Embossed Monogram */}
      <text
        x="50"
        y="59"
        textAnchor="middle"
        fill="#E9D8BE"
        fillOpacity="0.92"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="30"
        fontStyle="italic"
        fontWeight="500"
        letterSpacing="1"
      >
        {monogram}
      </text>
    </svg>
  );
}
