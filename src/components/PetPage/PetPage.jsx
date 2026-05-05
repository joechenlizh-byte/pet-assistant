import { useWeather } from '../../context/WeatherContext';
import WeatherBackground from './WeatherBackground';
import PetDisplay from './PetDisplay';
import PetStats from './PetStats';
import InteractionButtons from './InteractionButtons';
import WeatherCard from './WeatherCard';
import './PetPage.css';

function PetPage() {
  const { weather } = useWeather();
  const weatherCode = weather?.weatherCode ?? 0;

  return (
    <WeatherBackground weatherCode={weatherCode}>
      <div className="pet-page">
        <WeatherCard />
        <PetDisplay />
        <PetStats />
        <InteractionButtons />
      </div>
    </WeatherBackground>
  );
}

export default PetPage;
