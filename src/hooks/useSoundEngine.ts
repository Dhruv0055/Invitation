import { useCallback, useEffect, useRef, useState } from 'react';
import invitationConfig from '../config/invitation';

export interface SoundEngine {
  isMuted: boolean;
  isPlayingMusic: boolean;
  toggleMute: () => void;
  startMusic: () => Promise<void>;
  playCoverOpen: () => void;
  playPageTurn: () => void;
  playRibbon: () => void;
  playChime: () => void;
  playCandleOut: () => void;
  playConfetti: () => void;
}

export function useSoundEngine(): SoundEngine {
  const { audio: cfg } = invitationConfig;
  const [isMuted, setIsMuted] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const musicElRef = useRef<HTMLAudioElement | null>(null);
  const musicMissingRef = useRef(false);
  const mutedRef = useRef(false);
  const musicBoxTimerRef = useRef<number | null>(null);

  useEffect(() => {
    mutedRef.current = isMuted;
    if (musicElRef.current) {
      musicElRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const getCtx = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (Ctx) ctxRef.current = new Ctx();
    }
    if (ctxRef.current && ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const playFileOrFallback = useCallback(
    async (src: string, volume: number, fallback: () => void) => {
      if (!cfg.enabled || mutedRef.current) return;
      if (src) {
        try {
          const el = new Audio(src);
          el.volume = volume;
          await el.play();
          return;
        } catch {
          // Graceful fallback when optional audio files are absent
        }
      }
      if (cfg.useSynthesizedFallback) {
        fallback();
      }
    },
    [cfg.enabled, cfg.useSynthesizedFallback]
  );

  // Soft music-box chime note helper
  const playBellNote = useCallback(
    (freq: number, delay = 0, duration = 1.4, peak = 0.025) => {
      const ctx = getCtx();
      if (!ctx || mutedRef.current) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    },
    [getCtx]
  );

  const synthNoise = useCallback(
    (duration: number, filterFreq: number, type: BiquadFilterType, vol: number) => {
      const ctx = getCtx();
      if (!ctx || mutedRef.current) return;
      const now = ctx.currentTime;
      const size = Math.floor(ctx.sampleRate * duration);
      const buf = ctx.createBuffer(1, size, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < size; i += 1) {
        const t = i / size;
        data[i] = (Math.random() * 2 - 1) * Math.sin(t * Math.PI);
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = type;
      filter.frequency.setValueAtTime(filterFreq, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
    },
    [getCtx]
  );

  const playCoverOpen = useCallback(() => {
    playFileOrFallback(cfg.coverOpenSrc, 0.35, () => {
      synthNoise(0.32, 700, 'lowpass', 0.09);
      playBellNote(523.25, 0.12, 1.5, 0.022);
      playBellNote(659.25, 0.28, 1.5, 0.02);
    });
  }, [cfg.coverOpenSrc, playBellNote, playFileOrFallback, synthNoise]);

  const playPageTurn = useCallback(() => {
    playFileOrFallback(cfg.pageTurnSrc, 0.28, () => {
      synthNoise(0.28, 1700, 'highpass', 0.04);
    });
  }, [cfg.pageTurnSrc, playFileOrFallback, synthNoise]);

  const playRibbon = useCallback(() => {
    playFileOrFallback(cfg.ribbonSrc, 0.25, () => {
      synthNoise(0.22, 2200, 'bandpass', 0.035);
    });
  }, [cfg.ribbonSrc, playFileOrFallback, synthNoise]);

  const playChime = useCallback(() => {
    playFileOrFallback(cfg.chimeSrc, 0.3, () => {
      playBellNote(783.99, 0, 1.1, 0.024);
      playBellNote(1046.5, 0.09, 1.2, 0.02);
    });
  }, [cfg.chimeSrc, playBellNote, playFileOrFallback]);

  const playCandleOut = useCallback(() => {
    playFileOrFallback(cfg.candleOutSrc, 0.3, () => {
      synthNoise(0.35, 900, 'bandpass', 0.06);
    });
  }, [cfg.candleOutSrc, playFileOrFallback, synthNoise]);

  const playConfetti = useCallback(() => {
    playFileOrFallback(cfg.confettiSrc, 0.3, () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        playBellNote(f, idx * 0.07, 1.3, 0.022);
      });
    });
  }, [cfg.confettiSrc, playBellNote, playFileOrFallback]);

  // Gentle synthesized music-box lullaby loop when MP3 is not provided
  const startSynthesizedLullaby = useCallback(() => {
    if (musicBoxTimerRef.current !== null || !cfg.useSynthesizedFallback) return;
    const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 659.25, 523.25];
    let step = 0;

    const tick = () => {
      if (!mutedRef.current) {
        playBellNote(melody[step % melody.length], 0, 1.6, 0.014);
      }
      step += 1;
      musicBoxTimerRef.current = window.setTimeout(tick, 950);
    };

    musicBoxTimerRef.current = window.setTimeout(tick, 400);
    setIsPlayingMusic(true);
  }, [cfg.useSynthesizedFallback, playBellNote]);

  const startMusic = useCallback(async () => {
    if (!cfg.enabled) return;
    if (musicMissingRef.current) {
      startSynthesizedLullaby();
      return;
    }

    try {
      if (!musicElRef.current) {
        const audio = new Audio(cfg.musicSrc);
        audio.loop = true;
        audio.volume = 0.2;
        audio.muted = mutedRef.current;
        audio.addEventListener('error', () => {
          musicMissingRef.current = true;
          startSynthesizedLullaby();
        });
        musicElRef.current = audio;
      }

      await musicElRef.current.play();
      setIsPlayingMusic(true);
    } catch {
      musicMissingRef.current = true;
      startSynthesizedLullaby();
    }
  }, [cfg.enabled, cfg.musicSrc, startSynthesizedLullaby]);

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
      if (musicBoxTimerRef.current !== null) {
        clearTimeout(musicBoxTimerRef.current);
      }
      if (musicElRef.current) {
        musicElRef.current.pause();
        musicElRef.current = null;
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return {
    isMuted,
    isPlayingMusic,
    toggleMute,
    startMusic,
    playCoverOpen,
    playPageTurn,
    playRibbon,
    playChime,
    playCandleOut,
    playConfetti,
  };
}
