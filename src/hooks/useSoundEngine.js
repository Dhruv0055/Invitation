import { useCallback, useEffect, useRef, useState } from 'react';
import invitationConfig from '../config/invitation';

/**
 * Sound engine that supports custom audio files in `public/audio/` and
 * gracefully falls back to gentle synthesized Web Audio cues when files
 * are not supplied. Audio only initializes after explicit user interaction.
 */
export function useSoundEngine() {
  const { audio: audioConfig } = invitationConfig;
  const [isMuted, setIsMuted] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  const audioCtxRef = useRef(null);
  const musicElRef = useRef(null);
  const musicAvailableRef = useRef(null);
  const isMutedRef = useRef(false);

  useEffect(() => {
    isMutedRef.current = isMuted;
    if (musicElRef.current) {
      musicElRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const getAudioContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        audioCtxRef.current = new Ctx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playFileOrFallback = useCallback(
    async (src, volume, fallbackFn) => {
      if (!audioConfig.enabled || isMutedRef.current) return;

      if (src) {
        try {
          const audio = new Audio(src);
          audio.volume = volume;
          await audio.play();
          return;
        } catch {
          // File missing or blocked — fall back to subtle synthesized cue
        }
      }

      if (audioConfig.useSynthesizedFallback && fallbackFn) {
        fallbackFn();
      }
    },
    [audioConfig.enabled, audioConfig.useSynthesizedFallback]
  );

  // Subtle synthesized wax-breaking snap + soft thud
  const synthWaxBreak = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Short filtered noise burst for wax crack
    const bufferSize = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      const env = Math.exp(-i / (ctx.sampleRate * 0.028));
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, now);
    filter.Q.setValueAtTime(1.4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }, [getAudioContext]);

  // Subtle synthesized paper rustle
  const synthPaperRustle = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const duration = 0.42;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      const t = i / bufferSize;
      const env = Math.sin(t * Math.PI) * 0.6;
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1600, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }, [getAudioContext]);

  // Gentle warm piano-like triad for invitation reveal
  const synthRevealChord = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.0, 493.88]; // Cmaj7

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.09);
      gain.gain.linearRampToValueAtTime(0.032, now + idx * 0.09 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 2.1);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 2.2);
    });
  }, [getAudioContext]);

  const playWaxBreak = useCallback(() => {
    playFileOrFallback(audioConfig.waxBreakSrc, 0.38, synthWaxBreak);
  }, [audioConfig.waxBreakSrc, playFileOrFallback, synthWaxBreak]);

  const playPaperRustle = useCallback(() => {
    playFileOrFallback(audioConfig.paperRustleSrc, 0.25, synthPaperRustle);
  }, [audioConfig.paperRustleSrc, playFileOrFallback, synthPaperRustle]);

  const playReveal = useCallback(() => {
    playFileOrFallback(audioConfig.revealSrc, 0.3, synthRevealChord);
  }, [audioConfig.revealSrc, playFileOrFallback, synthRevealChord]);

  const startMusic = useCallback(async () => {
    if (!audioConfig.enabled || !audioConfig.musicSrc) return;
    if (musicAvailableRef.current === false) return;

    try {
      if (!musicElRef.current) {
        const music = new Audio(audioConfig.musicSrc);
        music.loop = true;
        music.volume = 0.22;
        music.muted = isMutedRef.current;
        music.addEventListener('error', () => {
          musicAvailableRef.current = false;
          setIsPlayingMusic(false);
        });
        musicElRef.current = music;
      }

      await musicElRef.current.play();
      musicAvailableRef.current = true;
      setIsPlayingMusic(true);
    } catch {
      // Missing audio file or autoplay restriction — keep site running cleanly
      setIsPlayingMusic(false);
    }
  }, [audioConfig.enabled, audioConfig.musicSrc]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (!next && !isPlayingMusic) {
        startMusic();
      }
      return next;
    });
  }, [isPlayingMusic, startMusic]);

  useEffect(() => {
    return () => {
      if (musicElRef.current) {
        musicElRef.current.pause();
        musicElRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return {
    isMuted,
    isPlayingMusic,
    toggleMute,
    startMusic,
    playWaxBreak,
    playPaperRustle,
    playReveal,
  };
}
