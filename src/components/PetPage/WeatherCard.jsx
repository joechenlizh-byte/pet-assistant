import { useWeather } from '../../context/WeatherContext';
import './WeatherCard.css';

const WEATHER_EMOJI = {
  '晴': '☀️', '少云': '🌤️', '多云': '⛅', '阴': '☁️',
  '雾': '🌫️', '雾凇': '🌫️',
  '小雨': '🌦️', '中雨': '🌧️', '大雨': '🌧️',
  '小雪': '🌨️', '中雪': '❄️', '大雪': '❄️',
  '阵雨': '🌦️', '大阵雨': '🌧️', '暴雨': '⛈️',
  '雷雨': '⛈️', '雷雨+冰雹': '⛈️', '强雷雨': '⛈️',
};

function WeatherCard() {
  const { weather, loading } = useWeather();

  if (loading || !weather) {
    return <div className="weather-card">加载中...</div>;
  }

  const emoji = WEATHER_EMOJI[weather.description] || '🌡️';

  return (
    <div className="weather-card">
      <div className="weather-main">
        <span className="weather-emoji">{emoji}</span>
        <span className="weather-temp">{weather.temperature}°</span>
      </div>
      <div className="weather-detail">
        <span>{weather.description}</span>
        <span>H:{weather.maxTemp}° L:{weather.minTemp}°</span>
      </div>
    </div>
  );
}

export default WeatherCard;
