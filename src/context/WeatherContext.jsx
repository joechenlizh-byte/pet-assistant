import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchWeather, getDefaultLocation } from '../utils/weather';
import { loadSettings } from '../utils/storage';

const WeatherContext = createContext(null);

export function WeatherProvider({ children }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const settings = loadSettings();
      const loc = settings.location || getDefaultLocation();
      const data = await fetchWeather(loc.lat, loc.lon);
      setWeather(data);
    } catch {
      // 天气获取失败时保持旧数据
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, 30 * 60 * 1000);
    return () => clearInterval(timer);
  }, [refresh]);

  return (
    <WeatherContext.Provider value={{ weather, loading, refresh }}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error('useWeather must be inside WeatherProvider');
  return ctx;
}
