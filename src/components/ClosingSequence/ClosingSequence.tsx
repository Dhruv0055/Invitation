import { CalendarDays, Heart, RotateCcw } from 'lucide-react';
import invitationConfig from '../../config/invitation';
import {
  InteractiveButterfly,
  SparkleStar,
} from '../Illustrations/StorybookIllustrations';
import type { SoundEngine } from '../../hooks/useSoundEngine';

interface ClosingSequenceProps {
  onReplayStory: () => void;
  onViewInvite: () => void;
  soundEngine: SoundEngine;
}

export function ClosingLeft({ soundEngine }: { soundEngine: SoundEngine }) {
  const { closing, celebrant } = invitationConfig;

  return (
    <div className="relative h-full flex flex-col items-center justify-center text-center px-3 py-4">
      <div className="flex items-center justify-between w-full max-w-[220px] mb-6">
        <InteractiveButterfly size={34} color="#D99BA6" onInteract={soundEngine.playChime} />
        <SparkleStar size={22} onInteract={soundEngine.playChime} />
        <InteractiveButterfly size={30} color="#AABED4" onInteract={soundEngine.playChime} />
      </div>

      <h2 className="font-storybook italic text-[24px] sm:text-[30px] text-[#884355] leading-snug max-w-xs">
        {closing.message}
      </h2>

      <p className="font-literary text-[18px] sm:text-[20px] text-[#795747] mt-5">
        {closing.subMessage}
      </p>

      <div className="mt-8">
        <p className="font-handwritten text-[28px] text-[#884355] leading-none">
          {closing.signOff}
        </p>
        <p className="font-handwritten text-[34px] text-[#795747] leading-tight mt-1">
          {celebrant.familyName}
        </p>
      </div>
    </div>
  );
}

export function ClosingRight({
  onReplayStory,
  onViewInvite,
  soundEngine,
}: ClosingSequenceProps) {
  const { closing, branding, celebrant } = invitationConfig;

  return (
    <div className="relative h-full flex flex-col items-center justify-between text-center px-3 py-4">
      <div />

      {/* Closed Cover Keepsake Medallion */}
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-[#D99BA6]/25 border border-[#D99BA6] flex items-center justify-center shadow-inner mb-6">
          <Heart className="w-9 h-9 text-[#884355] fill-[#D99BA6]/60" strokeWidth={1.4} />
        </div>

        <p className="font-storybook text-[20px] text-[#884355]">
          {celebrant.name}’s First Chapter
        </p>

        <div className="mt-7 flex flex-col gap-3 w-full max-w-[230px]">
          <button
            type="button"
            onClick={() => {
              soundEngine.playCoverOpen();
              onReplayStory();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#884355] hover:bg-[#795747] text-[#FFF9EE] font-ui text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{closing.replayStoryLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playPageTurn();
              onViewInvite();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#795747]/45 hover:border-[#884355] text-[#795747] hover:text-[#884355] font-ui text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer"
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span>{closing.viewInviteLabel}</span>
          </button>
        </div>
      </div>

      {branding.enabled && (
        <p className="font-ui text-[10px] tracking-[0.2em] uppercase text-[#795747]/55 pt-4">
          {branding.text}
        </p>
      )}
    </div>
  );
}
