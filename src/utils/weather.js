const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

const WMO_CODES = {
  0: '晴', 1: '少云', 2: '多云', 3: '阴',
  45: '雾', 48: '雾凇',
  51: '小雨', 53: '中雨', 55: '大雨',
  61: '小雨', 63: '中雨', 65: '大雨',
  71: '小雪', 73: '中雪', 75: '大雪',
  80: '阵雨', 81: '大阵雨', 82: '暴雨',
  95: '雷雨', 96: '雷雨+冰雹', 99: '强雷雨',
};

export function weatherCodeToScene(code) {
  if ([0, 1].includes(code)) return 'sunny';
  if ([2].includes(code)) return 'partly-cloudy';
  if ([3, 45, 48].includes(code)) return 'cloudy';
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'rainy';
  if ([95, 96, 99].includes(code)) return 'stormy';
  if ([71, 73, 75].includes(code)) return 'snowy';
  return 'sunny';
}

export function getWeatherDescription(code) {
  return WMO_CODES[code] || '未知';
}

export async function fetchWeather(lat, lon) {
  const url = `${BASE_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1`;
  const res = await fetch(url);
  const data = await res.json();
  return {
    temperature: Math.round(data.current.temperature_2m),
    weatherCode: data.current.weather_code,
    description: getWeatherDescription(data.current.weather_code),
    maxTemp: Math.round(data.daily.temperature_2m_max[0]),
    minTemp: Math.round(data.daily.temperature_2m_min[0]),
  };
}

export function getDefaultLocation() {
  return { lat: 39.9042, lon: 116.4074 };
}
