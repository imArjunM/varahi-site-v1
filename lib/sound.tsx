"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { ringBlessing, ringChime, ringTempleBell } from "./bell";

type Bell = "temple" | "chime" | "blessing";
type SoundContextValue = {
  /** Ambient temple sound is playing. */
  on: boolean;
  toggle: () => void;
  /**
   * Ring a bell. Feedback bells ("chime", "blessing") respect the visitor's
   * sound setting; pass force for bells the visitor rings on purpose.
   */
  ring: (bell?: Bell, force?: boolean) => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);
const PREF_KEY = "varahi-sound";

/**
 * Start the temple ambience (with a welcome bell) on the visitor's first tap
 * or key press, as browsers block sound until then. Visitors who turn sound
 * off are remembered. Set to false to only play sound from the header button.
 */
const WELCOME_BELL_ON_FIRST_INTERACTION = true;

const play = { temple: ringTempleBell, chime: ringChime, blessing: ringBlessing };

/**
 * Temple sound for the whole site: the ambient bell loop plus synthesised
 * bells. Lives in the layout so it keeps playing between pages.
 */
export function SoundProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const onRef = useRef(false);
  const mutedRef = useRef(false);

  const setPlaying = (value: boolean) => {
    onRef.current = value;
    setOn(value);
  };

  const startAmbient = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.22;
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  useEffect(() => {
    try {
      mutedRef.current = localStorage.getItem(PREF_KEY) === "off";
    } catch {}
    if (mutedRef.current) return;
    startAmbient(); // works only where the browser allows autoplay

    if (!WELCOME_BELL_ON_FIRST_INTERACTION) return;
    const welcome = (event: Event) => {
      const target = event.target as HTMLElement | null;
      // Let the sound controls themselves decide.
      if (target?.closest("[data-sound-control]")) return cleanup();
      if (!mutedRef.current && !onRef.current) {
        ringTempleBell();
        startAmbient();
      }
      cleanup();
    };
    const cleanup = () => {
      window.removeEventListener("pointerdown", welcome, true);
      window.removeEventListener("keydown", welcome, true);
    };
    window.addEventListener("pointerdown", welcome, true);
    window.addEventListener("keydown", welcome, true);
    return cleanup;
  }, [startAmbient]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      mutedRef.current = false;
      ringTempleBell();
      startAmbient();
      try { localStorage.setItem(PREF_KEY, "on"); } catch {}
    } else {
      audio.pause();
      mutedRef.current = true;
      setPlaying(false);
      try { localStorage.setItem(PREF_KEY, "off"); } catch {}
    }
  }, [startAmbient]);

  const ring = useCallback((bell: Bell = "temple", force = false) => {
    if (!force && (mutedRef.current || !onRef.current)) return;
    play[bell]();
  }, []);

  return (
    <SoundContext.Provider value={{ on, toggle, ring }}>
      <audio ref={audioRef} src="/audio/divine-bell.mp3" preload="none" loop />
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) throw new Error("useSound must be used inside SoundProvider");
  return context;
}

/** Same as useSound, but safe outside the provider (e.g. on the error page). */
export function useOptionalSound() {
  return useContext(SoundContext);
}
