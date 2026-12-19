"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { weddingConfig } from "@/config/wedding";
import { useLanguage } from "./LanguageProvider";

const PRE_REVEAL_DELAY_MS = 450;

interface MusicContextValue {
  isPlaying: boolean;
  isRevealed: boolean;
  togglePlayback: () => Promise<void>;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export function MusicProvider({ children }: { children: ReactNode }) {
  const { locale, content } = useLanguage();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);
  const pausedByVisibilityRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(false);
  const [isRevealed, setIsRevealed] = useState(!weddingConfig.music.enabled);

  const clearFadeTimer = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const clearRevealTimer = useCallback(() => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  }, []);

  const scheduleReveal = useCallback(
    (delayMs: number) => {
      clearRevealTimer();
      if (delayMs <= 0) {
        setIsRevealed(true);
        return;
      }
      revealTimerRef.current = window.setTimeout(() => {
        setIsRevealed(true);
      }, delayMs);
    },
    [clearRevealTimer]
  );

  const fadeVolumeIn = useCallback(
    (audio: HTMLAudioElement) => {
      clearFadeTimer();
      const target = Math.max(0, Math.min(1, weddingConfig.music.volume));
      // Start slightly audible immediately so the opening note is heard before the logo blooms
      const startVol = target * 0.35;
      audio.volume = startVol;

      const stepCount = 12;
      const stepDelta = (target - startVol) / stepCount;
      let step = 0;

      fadeTimerRef.current = window.setInterval(() => {
        step += 1;
        audio.volume = Math.min(target, startVol + step * stepDelta);
        if (step >= stepCount) {
          clearFadeTimer();
        }
      }, 40);
    },
    [clearFadeTimer]
  );

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userPausedRef.current) return false;

    try {
      const target = Math.max(0, Math.min(1, weddingConfig.music.volume));
      audio.volume = target * 0.35;
      await audio.play();
      fadeVolumeIn(audio);
      setIsPlaying(true);
      setNeedsInteraction(false);
      return true;
    } catch {
      return false;
    }
  }, [fadeVolumeIn]);

  useEffect(() => {
    if (!weddingConfig.music.enabled) return;

    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;

    // Attempt autoplay before revealing the logo
    void startPlayback().then((ok) => {
      if (cancelled) return;
      if (ok) {
        scheduleReveal(PRE_REVEAL_DELAY_MS);
      } else {
        setNeedsInteraction(true);
      }
    });

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (!audio.paused) {
          pausedByVisibilityRef.current = true;
          clearFadeTimer();
          audio.pause();
          setIsPlaying(false);
        }
      } else if (pausedByVisibilityRef.current && !userPausedRef.current) {
        pausedByVisibilityRef.current = false;
        void startPlayback();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearFadeTimer();
      clearRevealTimer();
      audio.pause();
    };
  }, [clearFadeTimer, clearRevealTimer, scheduleReveal, startPlayback]);

  const handleEnterWithMusic = useCallback(async () => {
    userPausedRef.current = false;
    setNeedsInteraction(false);
    const ok = await startPlayback();
    scheduleReveal(ok ? PRE_REVEAL_DELAY_MS : 0);
  }, [scheduleReveal, startPlayback]);

  const handleContinueWithoutSound = useCallback(
    (event: React.MouseEvent) => {
      event.stopPropagation();
      userPausedRef.current = true;
      setNeedsInteraction(false);
      setIsPlaying(false);
      scheduleReveal(0);
    },
    [scheduleReveal]
  );

  const togglePlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      pausedByVisibilityRef.current = false;
      clearFadeTimer();
      audio.pause();
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;
    await startPlayback();
  }, [clearFadeTimer, startPlayback]);

  return (
    <MusicContext.Provider value={{ isPlaying, isRevealed, togglePlayback }}>
      {weddingConfig.music.enabled ? (
        <audio
          ref={audioRef}
          src={weddingConfig.music.src}
          loop
          preload="auto"
          playsInline
        />
      ) : null}

      <div
        className="reveal-stage flex min-h-dvh flex-col"
        data-revealed={isRevealed ? "true" : "false"}
      >
        {children}
      </div>

      {/* Shown only if browser blocks unmuted autoplay so music starts before logo reveal */}
      {needsInteraction && !isRevealed ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={content.copy.enterPrompt}
          onClick={() => void handleEnterWithMusic()}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              void handleEnterWithMusic();
            }
          }}
          tabIndex={0}
          className="fixed inset-0 z-30 flex cursor-pointer flex-col items-center justify-center px-6 text-center focus:outline-none"
        >
          <div className="theme-toggle-btn flex flex-col items-center gap-3 rounded-3xl px-7 py-6 shadow-lg">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19.952 1.651a.75.75 0 0 1 .298.599V16.303a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.403-4.909l2.311-.66a1.5 1.5 0 0 0 1.088-1.442V6.994l-9 2.572v9.737a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.402-4.909l2.31-.66a1.5 1.5 0 0 0 1.088-1.442V5.25a.75.75 0 0 1 .544-.721l10.5-3a.75.75 0 0 1 .658.122Z" />
              </svg>
            </span>

            <span
              className={`shimmer-text font-serif font-bold ${
                locale === "mr"
                  ? "pt-2 text-2xl leading-[1.15] tracking-normal sm:text-3xl"
                  : "py-0.5 text-xl tracking-wide sm:text-2xl"
              }`}
            >
              {content.displayNames}
            </span>

            <span
              className={`text-xs font-medium text-muted ${
                locale === "mr" ? "tracking-wide" : "tracking-[0.18em] uppercase"
              }`}
            >
              {content.copy.enterPrompt}
            </span>

            <button
              type="button"
              onClick={handleContinueWithoutSound}
              className="mt-1 cursor-pointer text-[11px] text-muted/80 underline underline-offset-4 transition-colors hover:text-primary"
            >
              {content.copy.enterWithoutSoundLabel}
            </button>
          </div>
        </div>
      ) : null}
    </MusicContext.Provider>
  );
}

export function BackgroundMusic() {
  const { content } = useLanguage();
  const context = useContext(MusicContext);

  if (!weddingConfig.music.enabled || !context) {
    return null;
  }

  const { isPlaying, togglePlayback } = context;
  const label = isPlaying
    ? content.copy.musicMuteLabel
    : content.copy.musicPlayLabel;

  return (
    <button
      type="button"
      onClick={() => void togglePlayback()}
      aria-pressed={isPlaying}
      aria-label={label}
      title={label}
      className="theme-toggle-btn inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span
        aria-hidden="true"
        className="inline-flex h-3.5 items-end gap-[2px]"
      >
        <span
          className={`w-[2px] rounded-full bg-accent transition-all ${
            isPlaying ? "music-bar music-bar-1 h-3" : "h-1.5 opacity-65"
          }`}
        />
        <span
          className={`w-[2px] rounded-full bg-accent transition-all ${
            isPlaying ? "music-bar music-bar-2 h-3.5" : "h-2.5 opacity-65"
          }`}
        />
        <span
          className={`w-[2px] rounded-full bg-accent transition-all ${
            isPlaying ? "music-bar music-bar-3 h-2.5" : "h-1.5 opacity-65"
          }`}
        />
      </span>
      <span className="text-[11px] text-primary">{label}</span>
    </button>
  );
}
