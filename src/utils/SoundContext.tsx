import React, { createContext, useContext, useState, useCallback } from 'react';
import { arcadeSound } from './arcadeSound';

interface SoundContextValue {
  soundEnabled: boolean;
  toggleSound: () => void;
  playClick: () => void;
  playTab: () => void;
  playSelect: () => void;
  playDeselect: () => void;
  playStart: () => void;
  playSuccess: () => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Always starts muted by default per user choice
  const [soundEnabled, setSoundEnabled] = useState(false);

  const toggleSound = useCallback(() => {
    setSoundEnabled(prev => {
      const next = !prev;
      arcadeSound.setEnabled(next);
      return next;
    });
  }, []);

  const value: SoundContextValue = {
    soundEnabled,
    toggleSound,
    playClick: () => arcadeSound.playClick(),
    playTab: () => arcadeSound.playTab(),
    playSelect: () => arcadeSound.playSelect(),
    playDeselect: () => arcadeSound.playDeselect(),
    playStart: () => arcadeSound.playStart(),
    playSuccess: () => arcadeSound.playSuccess(),
  };

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
};

export const useArcadeSound = (): SoundContextValue => {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    return {
      soundEnabled: false,
      toggleSound: () => {},
      playClick: () => {},
      playTab: () => {},
      playSelect: () => {},
      playDeselect: () => {},
      playStart: () => {},
      playSuccess: () => {},
    };
  }
  return ctx;
};
