import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { loadPetState, savePetState } from '../utils/storage';

const PetContext = createContext(null);

const DECAY_RATES = {
  hunger: { interval: 10 * 60 * 1000, amount: 2 },
  mood:   { interval: 10 * 60 * 1000, amount: 1 },
  energy: { interval: 20 * 60 * 1000, amount: 1 },
};

function applyDecay(state) {
  const now = Date.now();
  const elapsed = now - state.lastUpdate;
  if (elapsed <= 0) return state;

  const newState = { ...state, lastUpdate: now };
  for (const [attr, rate] of Object.entries(DECAY_RATES)) {
    const ticks = Math.floor(elapsed / rate.interval);
    newState[attr] = Math.max(0, state[attr] - ticks * rate.amount);
  }
  return newState;
}

export function PetProvider({ children }) {
  const [pet, setPet] = useState(() => applyDecay(loadPetState()));
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setPet(prev => {
        const updated = applyDecay({ ...prev, lastUpdate: prev.lastUpdate });
        savePetState(updated);
        return updated;
      });
    }, 30000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const feed = useCallback(() => {
    setPet(prev => {
      const next = { ...prev, hunger: Math.min(100, prev.hunger + 30) };
      savePetState(next);
      return next;
    });
  }, []);

  const pet_ = useCallback(() => {
    setPet(prev => {
      const next = { ...prev, mood: Math.min(100, prev.mood + 20) };
      savePetState(next);
      return next;
    });
  }, []);

  const play = useCallback(() => {
    setPet(prev => {
      const next = {
        ...prev,
        energy: Math.max(0, prev.energy - 10),
        hunger: Math.max(0, prev.hunger - 10),
      };
      savePetState(next);
      return next;
    });
  }, []);

  const rest = useCallback(() => {
    setPet(prev => {
      const next = { ...prev, energy: Math.min(100, prev.energy + 30) };
      savePetState(next);
      return next;
    });
  }, []);

  const rename = useCallback((name) => {
    setPet(prev => {
      const next = { ...prev, name };
      savePetState(next);
      return next;
    });
  }, []);

  const addMood = useCallback((amount) => {
    setPet(prev => {
      const next = { ...prev, mood: Math.min(100, prev.mood + amount) };
      savePetState(next);
      return next;
    });
  }, []);

  const getPetState = useCallback(() => {
    const { hunger, mood, energy } = pet;
    const lowCount = [hunger, mood, energy].filter(v => v < 20).length;
    if (lowCount >= 2) return 'sick';
    if (hunger < 20) return 'hungry';
    if (mood < 20) return 'sad';
    if (energy < 20) return 'sleepy';
    return 'happy';
  }, [pet]);

  return (
    <PetContext.Provider value={{ pet, feed, pet_, play, rest, rename, addMood, getPetState }}>
      {children}
    </PetContext.Provider>
  );
}

export function usePet() {
  const ctx = useContext(PetContext);
  if (!ctx) throw new Error('usePet must be inside PetProvider');
  return ctx;
}
