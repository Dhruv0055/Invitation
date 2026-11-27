import { useMemo, useState } from 'react';
import invitationConfig from '../../config/invitation';
import { useSoundEngine } from '../../hooks/useSoundEngine';
import BookCover from '../BookCover/BookCover';
import PageTurnBook, { type BookSpread } from '../PageTurn/PageTurnBook';
import { ChapterOneLeft, ChapterOneRight } from '../ChapterOne/ChapterOne';
import { ChapterTwoLeft, ChapterTwoRight } from '../ChapterTwo/ChapterTwo';
import { ChapterThreeLeft, ChapterThreeRight } from '../ChapterThree/ChapterThree';
import { ChapterFourLeft, ChapterFourRight } from '../ChapterFour/ChapterFour';
import { ClosingLeft, ClosingRight } from '../ClosingSequence/ClosingSequence';
import RSVPLetter from '../RSVPLetter/RSVPLetter';
import AudioControl from '../AudioControl/AudioControl';

export default function StorybookApp() {
  const { visibility } = invitationConfig;
  const soundEngine = useSoundEngine();

  const [isBookOpen, setIsBookOpen] = useState(false);
  const [coverKey, setCoverKey] = useState(0);
  const [currentSpreadIndex, setCurrentSpreadIndex] = useState(0);
  const [rsvpOpen, setRsvpOpen] = useState(false);

  const spreads = useMemo<BookSpread[]>(() => {
    const list: BookSpread[] = [];

    if (visibility.showChapterOne) {
      list.push({
        id: 'ch-once',
        chapterLabel: 'Once Upon',
        leftPage: (
          <ChapterOneLeft
            isActive={isBookOpen && currentSpreadIndex === list.length}
            soundEngine={soundEngine}
          />
        ),
        rightPage: (
          <ChapterOneRight
            isActive={isBookOpen && currentSpreadIndex === list.length}
            soundEngine={soundEngine}
          />
        ),
      });
    }

    if (visibility.showChapterTwo) {
      const idx = list.length;
      list.push({
        id: 'ch-365',
        chapterLabel: '365 Days',
        leftPage: (
          <ChapterTwoLeft
            isActive={isBookOpen && currentSpreadIndex === idx}
            soundEngine={soundEngine}
          />
        ),
        rightPage: (
          <ChapterTwoRight
            isActive={isBookOpen && currentSpreadIndex === idx}
            soundEngine={soundEngine}
          />
        ),
      });
    }

    if (visibility.showChapterThree) {
      const idx = list.length;
      list.push({
        id: 'ch-one',
        chapterLabel: "She's ONE!",
        leftPage: (
          <ChapterThreeLeft
            isActive={isBookOpen && currentSpreadIndex === idx}
            soundEngine={soundEngine}
          />
        ),
        rightPage: (
          <ChapterThreeRight
            isActive={isBookOpen && currentSpreadIndex === idx}
            soundEngine={soundEngine}
          />
        ),
      });
    }

    if (visibility.showChapterFour) {
      list.push({
        id: 'ch-invite',
        chapterLabel: "You're Invited",
        leftPage: <ChapterFourLeft soundEngine={soundEngine} />,
        rightPage: (
          <ChapterFourRight
            soundEngine={soundEngine}
            onOpenRsvp={() => setRsvpOpen(true)}
          />
        ),
      });
    }

    if (visibility.showClosingSequence) {
      list.push({
        id: 'ch-closing',
        chapterLabel: 'The End',
        leftPage: <ClosingLeft soundEngine={soundEngine} />,
        rightPage: (
          <ClosingRight
            soundEngine={soundEngine}
            onReplayStory={() => {
              setIsBookOpen(false);
              setCurrentSpreadIndex(0);
              setCoverKey((k) => k + 1);
            }}
            onViewInvite={() => {
              const inviteIdx = list.findIndex((s) => s.id === 'ch-invite');
              if (inviteIdx >= 0) setCurrentSpreadIndex(inviteIdx);
            }}
          />
        ),
      });
    }

    return list;
  }, [currentSpreadIndex, isBookOpen, soundEngine, visibility]);

  return (
    <div className="storybook-table-surface relative min-h-[100dvh] w-full overflow-x-hidden">
      <div className="paper-fiber-overlay fixed inset-0 z-0" aria-hidden="true" />

      <main className="relative z-10 min-h-[100dvh] flex flex-col justify-center">
        {!isBookOpen ? (
          <BookCover
            key={coverKey}
            soundEngine={soundEngine}
            onOpenComplete={() => {
              setCurrentSpreadIndex(0);
              setIsBookOpen(true);
            }}
          />
        ) : (
          <div className="safe-area-pad w-full px-3 sm:px-6 py-4 sm:py-8">
            <PageTurnBook
              spreads={spreads}
              currentSpreadIndex={currentSpreadIndex}
              onSpreadChange={setCurrentSpreadIndex}
              soundEngine={soundEngine}
            />
          </div>
        )}
      </main>

      <RSVPLetter isOpen={rsvpOpen} onClose={() => setRsvpOpen(false)} />

      <AudioControl
        isMuted={soundEngine.isMuted}
        onToggle={soundEngine.toggleMute}
      />
    </div>
  );
}
