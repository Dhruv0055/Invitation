import React, { useState } from 'react';
import { RotateCcw, Share2 } from 'lucide-react';
import invitationConfig from '../../config/invitation';
import { EditorialDivider, WaxSealSvg } from '../common/Ornaments';

export default function ClosingLetter({ onReplay }) {
  const { closing, celebrant, branding, sections, seo } = invitationConfig;
  const [shareFeedback, setShareFeedback] = useState('');

  const handleShare = async () => {
    const shareData = {
      title: seo.title,
      text: `You are invited to celebrate ${celebrant.name}'s ${celebrant.age}th birthday.`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(window.location.href);
      setShareFeedback('Invitation link copied.');
      setTimeout(() => setShareFeedback(''), 3000);
    } catch {
      // User cancelled native share or clipboard unavailable
    }
  };

  return (
    <footer
      aria-label="Closing Letter"
      className="relative w-full max-w-[680px] mx-auto px-5 sm:px-8 pt-16 pb-20 sm:pt-20 sm:pb-24 text-center"
    >
      <EditorialDivider className="mb-12 sm:mb-14" />

      <p className="font-editorial text-[22px] sm:text-[28px] leading-[1.55] text-[#302720]/90 whitespace-pre-line">
        {closing.message}
      </p>

      <p className="font-editorial italic text-[19px] sm:text-[22px] text-[#721F32]/85 mt-8">
        {closing.closingLine}
      </p>

      <div className="mt-8 flex flex-col items-center">
        <p className="font-handwritten text-[34px] sm:text-[42px] text-[#721F32] leading-tight">
          {closing.signOff}
        </p>
        <p className="font-handwritten text-[40px] sm:text-[48px] text-[#721F32] leading-none mt-1">
          {celebrant.signature}
        </p>

        <div className="mt-8">
          <WaxSealSvg monogram={celebrant.monogram} size={56} />
        </div>
      </div>

      {/* Share & Replay Actions */}
      <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-w-[190px] px-6 py-3 border border-[#B49665]/70 text-[#302720] hover:border-[#721F32] hover:text-[#721F32] transition-colors font-functional text-[10px] sm:text-[11px] tracking-[0.24em] uppercase cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>{closing.shareLabel}</span>
        </button>

        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-w-[190px] px-6 py-3 border border-[#721F32]/60 text-[#721F32] hover:bg-[#721F32] hover:text-[#F5EFE6] transition-colors font-functional text-[10px] sm:text-[11px] tracking-[0.24em] uppercase cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>{closing.replayLabel}</span>
        </button>
      </div>

      {shareFeedback && (
        <p className="mt-4 font-editorial italic text-[16px] text-[#721F32]" role="status">
          {shareFeedback}
        </p>
      )}

      {sections.showBranding && branding?.text && (
        <p className="mt-16 font-functional text-[10px] tracking-[0.26em] uppercase text-[#302720]/45">
          {branding.text}
        </p>
      )}
    </footer>
  );
}
