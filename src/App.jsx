import { useState } from 'react';
import { PetProvider } from './context/PetContext';
import { HomeworkProvider } from './context/HomeworkContext';
import { WeatherProvider } from './context/WeatherContext';
import NavBar from './components/NavBar';
import PetPage from './components/PetPage/PetPage';
import HomeworkPage from './components/HomeworkPage/HomeworkPage';
import SettingsPage from './components/SettingsPage/SettingsPage';
import './App.css';

function App() {
  const [tab, setTab] = useState('pet');

  return (
    <PetProvider>
      <HomeworkProvider>
        <WeatherProvider>
          <div className="app">
            <div className="page-container">
              {tab === 'pet' && <PetPage />}
              {tab === 'homework' && <HomeworkPage />}
              {tab === 'settings' && <SettingsPage />}
            </div>
            <NavBar activeTab={tab} onTabChange={setTab} />
          </div>
        </WeatherProvider>
      </HomeworkProvider>
    </PetProvider>
  );
}

export default App;
