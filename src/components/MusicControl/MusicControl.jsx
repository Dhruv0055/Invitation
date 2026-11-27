import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import invitationConfig from '../../config/invitation';

export default function MusicControl({ isMuted, onToggleMute }) {
  if (!invitationConfig.audio.enabled) return null;

  return (
    <button
      type="button"
      onClick={onToggleMute}
      aria-label={isMuted ? 'Unmute invitation sound' : 'Mute invitation sound'}
      title={isMuted ? 'Unmute sound' : 'Mute sound'}
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#F5EFE6]/92 backdrop-blur-[2px] border border-[#B49665]/55 text-[#721F32] hover:border-[#721F32] transition-colors shadow-[0_6px_18px_-8px_rgba(48,39,32,0.3)] cursor-pointer"
    >
      {isMuted ? (
        <VolumeX className="w-4 h-4" strokeWidth={1.6} />
      ) : (
        <Volume2 className="w-4 h-4" strokeWidth={1.6} />
      )}
      <span className="font-functional text-[9px] sm:text-[10px] tracking-[0.22em] uppercase">
        {isMuted ? 'Muted' : 'Sound'}
      </span>
    </button>
  );
}
