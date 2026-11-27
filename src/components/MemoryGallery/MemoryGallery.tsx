import { useState } from 'react';
import { X } from 'lucide-react';
import type { PhotoMemory } from '../../config/invitation';
import type { SoundEngine } from '../../hooks/useSoundEngine';

interface MemoryGalleryProps {
  photos: PhotoMemory[];
  soundEngine: SoundEngine;
}

export default function MemoryGallery({ photos, soundEngine }: MemoryGalleryProps) {
  const [selected, setSelected] = useState<PhotoMemory | null>(null);

  const openPhoto = (photo: PhotoMemory) => {
    soundEngine.playChime();
    setSelected(photo);
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:gap-5 items-start">
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => openPhoto(photo)}
            style={{ transform: `rotate(${photo.rotation}deg)` }}
            className={`ch2-scrap-item group relative bg-[#FFF9EE] p-2 pb-4 border border-[#795747]/20 shadow-[0_8px_18px_-10px_rgba(121,87,71,0.32)] text-left transition-transform duration-300 hover:scale-[1.03] cursor-pointer ${
              idx % 2 === 1 ? 'mt-4' : ''
            }`}
          >
            {/* Washi Tape */}
            <span
              aria-hidden="true"
              className={`absolute -top-2 left-1/2 -translate-x-1/2 w-11 h-3.5 ${
                idx % 2 === 0 ? 'bg-[#D99BA6]/55' : 'bg-[#A9B79A]/55'
              } -rotate-2`}
            />

            <div className="aspect-square w-full overflow-hidden bg-[#F8EFDC] border border-[#795747]/10">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <span className="block font-ui text-[9px] tracking-[0.18em] uppercase text-[#884355]/75 mt-2">
              {photo.monthLabel}
            </span>
            <span className="block font-handwritten text-[17px] sm:text-[19px] leading-tight text-[#795747] mt-0.5">
              {photo.caption}
            </span>
          </button>
        ))}
      </div>

      {/* Enlarged Polaroid Lightbox */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.caption}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 bg-[#795747]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#FFF9EE] p-4 pb-7 max-w-sm w-full border border-[#D99BA6]/50 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photograph"
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#884355] text-[#FFF9EE] flex items-center justify-center shadow cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#F8EFDC] border border-[#795747]/15">
              <img
                src={selected.src}
                alt={selected.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-ui text-[10px] tracking-[0.2em] uppercase text-[#884355] mt-3">
              {selected.monthLabel}
            </p>
            <p className="font-handwritten text-[26px] text-[#795747] leading-snug mt-0.5">
              {selected.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
