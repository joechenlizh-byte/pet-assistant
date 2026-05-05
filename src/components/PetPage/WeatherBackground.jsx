import { useMemo } from 'react';
import { weatherCodeToScene } from '../../utils/weather';
import './WeatherBackground.css';

function WeatherBackground({ weatherCode, children }) {
  const scene = useMemo(() => weatherCodeToScene(weatherCode), [weatherCode]);

  return (
    <div className={`weather-bg weather-bg--${scene}`}>
      <div className="weather-particles" />
      {children}
    </div>
  );
}

export default WeatherBackground;
