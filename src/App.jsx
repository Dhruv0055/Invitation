import React, { useMemo, useState } from 'react';
import invitationConfig from './config/invitation';
import { useSoundEngine } from './hooks/useSoundEngine';
import EnvelopeScene from './components/Envelope/EnvelopeScene';
import InvitationReveal from './components/InvitationReveal/InvitationReveal';
import PhotoGallery from './components/PhotoGallery/PhotoGallery';
import Countdown from './components/Countdown/Countdown';
import EventDetails from './components/EventDetails/EventDetails';
import RSVP from './components/RSVP/RSVP';
import ClosingLetter from './components/ClosingLetter/ClosingLetter';
import MusicControl from './components/MusicControl/MusicControl';
import AmbientPaperBackground from './components/common/AmbientPaperBackground';

export default function App() {
  const { guest, sections } = invitationConfig;
  const soundEngine = useSoundEngine();

  const [isOpened, setIsOpened] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const guestName = useMemo(() => {
    if (typeof window === 'undefined' || !guest.allowUrlParam) {
      return guest.defaultName || '';
    }
    const params = new URLSearchParams(window.location.search);
    const paramName = params.get('guest');
    return (paramName || guest.defaultName || '').trim().slice(0, 60);
  }, [guest.allowUrlParam, guest.defaultName]);

  const handleOpenComplete = () => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsOpened(false);
      setReplayKey((prev) => prev + 1);
    }, 250);
  };

  return (
    <div className="paper-surface relative min-h-[100dvh] w-full overflow-x-hidden">
      <AmbientPaperBackground />
      <div className="paper-grain-overlay fixed inset-0 z-0" aria-hidden="true" />

      <main className="relative z-10">
        {!isOpened ? (
          <EnvelopeScene
            key={replayKey}
            onOpenComplete={handleOpenComplete}
            soundEngine={soundEngine}
            guestName={guestName}
          />
        ) : (
          <div className="relative">
            <InvitationReveal guestName={guestName} />

            {sections.showGallery && <PhotoGallery />}

            <Countdown />

            <EventDetails />

            {sections.showRsvp && <RSVP guestName={guestName} />}

            <ClosingLetter onReplay={handleReplay} />
          </div>
        )}
      </main>

      <MusicControl
        isMuted={soundEngine.isMuted}
        onToggleMute={soundEngine.toggleMute}
      />
    </div>
  );
}
