import { Volume2, VolumeX } from 'lucide-react';
import invitationConfig from '../../config/invitation';

interface AudioControlProps {
  isMuted: boolean;
  onToggle: () => void;
}

export default function AudioControl({ isMuted, onToggle }: AudioControlProps) {
  if (!invitationConfig.audio.enabled) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isMuted ? 'Unmute music box audio' : 'Mute music box audio'}
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2 px-3.5 py-2 bg-[#FFF9EE]/95 border border-[#D99BA6]/70 text-[#884355] hover:border-[#884355] shadow-sm transition-colors cursor-pointer"
    >
      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      <span className="font-ui text-[10px] tracking-[0.18em] uppercase">
        {isMuted ? 'Muted' : 'Music'}
      </span>
    </button>
  );
}
