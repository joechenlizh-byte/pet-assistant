import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { loadHomeworks, saveHomeworks } from '../utils/storage';

const HomeworkContext = createContext(null);

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function HomeworkProvider({ children }) {
  const [homeworks, setHomeworks] = useState(loadHomeworks);
  const [reminder, setReminder] = useState(null);
  const snoozeRef = useRef({});

  useEffect(() => {
    saveHomeworks(homeworks);
  }, [homeworks]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      for (const hw of homeworks) {
        if (hw.completed) continue;
        const deadline = new Date(hw.deadline).getTime();
        const remaining = deadline - now;
        if (remaining <= 30 * 60 * 1000 && remaining > 0) {
          const snoozedUntil = snoozeRef.current[hw.id] || 0;
          if (now > snoozedUntil) {
            setReminder(hw);
            return;
          }
        }
      }
    }, 60000);
    return () => clearInterval(timer);
  }, [homeworks]);

  const addHomework = useCallback((hw) => {
    const newHw = { ...hw, id: genId(), completed: false, createdAt: new Date().toISOString() };
    setHomeworks(prev => [newHw, ...prev]);
  }, []);

  const updateHomework = useCallback((id, updates) => {
    setHomeworks(prev => prev.map(h => h.id === id ? { ...h, ...updates } : h));
  }, []);

  const deleteHomework = useCallback((id) => {
    setHomeworks(prev => prev.filter(h => h.id !== id));
  }, []);

  const toggleComplete = useCallback((id) => {
    setHomeworks(prev => prev.map(h =>
      h.id === id ? { ...h, completed: !h.completed } : h
    ));
  }, []);

  const dismissReminder = useCallback(() => setReminder(null), []);

  const snoozeReminder = useCallback((id) => {
    snoozeRef.current[id] = Date.now() + 10 * 60 * 1000;
    setReminder(null);
  }, []);

  const getSortedHomeworks = useCallback(() => {
    const pending = homeworks.filter(h => !h.completed)
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    const done = homeworks.filter(h => h.completed)
      .sort((a, b) => new Date(b.deadline) - new Date(a.deadline));
    return [...pending, ...done];
  }, [homeworks]);

  const getOverdueCount = useCallback(() => {
    const now = Date.now();
    return homeworks.filter(h => !h.completed && new Date(h.deadline).getTime() < now).length;
  }, [homeworks]);

  return (
    <HomeworkContext.Provider value={{
      homeworks: getSortedHomeworks(),
      reminder,
      addHomework,
      updateHomework,
      deleteHomework,
      toggleComplete,
      dismissReminder,
      snoozeReminder,
      getOverdueCount,
    }}>
      {children}
    </HomeworkContext.Provider>
  );
}

export function useHomework() {
  const ctx = useContext(HomeworkContext);
  if (!ctx) throw new Error('useHomework must be inside HomeworkProvider');
  return ctx;
}
