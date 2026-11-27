import React from 'react';
import invitationConfig from '../../config/invitation';
import { CornerOrnament, EditorialDivider } from '../common/Ornaments';

export default function RSVP({ guestName = '' }) {
  const { warmNote, celebrant } = invitationConfig;

  return (
    <section
      aria-label="Personal Invitation Note"
      className="relative w-full max-w-[660px] mx-auto px-4 sm:px-8 py-20 sm:py-28"
    >
      <div className="paper-surface deckle-card relative px-6 sm:px-14 py-14 sm:py-20 border border-[#B49665]/50 text-center">
        <div
          className="pointer-events-none absolute inset-2.5 border border-[#B49665]/25"
          aria-hidden="true"
        >
          <CornerOrnament position="top-left" className="absolute -top-[1px] -left-[1px]" />
          <CornerOrnament position="top-right" className="absolute -top-[1px] -right-[1px]" />
          <CornerOrnament position="bottom-left" className="absolute -bottom-[1px] -left-[1px]" />
          <CornerOrnament position="bottom-right" className="absolute -bottom-[1px] -right-[1px]" />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <p className="font-functional text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#B49665] mb-3">
            {warmNote.eyebrow}
          </p>

          <h2 className="font-editorial text-[36px] sm:text-[50px] text-[#721F32] font-normal leading-tight">
            {warmNote.heading}
          </h2>

          {guestName && (
            <p className="font-handwritten text-[28px] sm:text-[32px] text-[#721F32]/90 mt-4">
              Dearest {guestName},
            </p>
          )}

          <EditorialDivider className="my-7 sm:my-8" />

          <p className="font-editorial text-[18px] sm:text-[21px] text-[#302720]/85 leading-[1.75] max-w-md">
            {warmNote.body}
          </p>

          <p className="font-editorial italic text-[20px] sm:text-[23px] text-[#721F32]/90 mt-8">
            {warmNote.closingWhisper}
          </p>

          <p className="font-handwritten text-[34px] sm:text-[40px] text-[#721F32] mt-6 leading-none">
            {celebrant.signature}
          </p>
        </div>
      </div>
    </section>
  );
}
