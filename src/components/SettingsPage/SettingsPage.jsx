import { useState } from 'react';
import { usePet } from '../../context/PetContext';
import { useWeather } from '../../context/WeatherContext';
import { loadSettings, saveSettings } from '../../utils/storage';
import './SettingsPage.css';

function SettingsPage() {
  const { pet, rename } = usePet();
  const { refresh } = useWeather();
  const [name, setName] = useState(pet.name);
  const [locationStatus, setLocationStatus] = useState('');

  const handleRename = () => {
    if (name.trim()) rename(name.trim());
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('浏览器不支持定位');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const settings = loadSettings();
        saveSettings({
          ...settings,
          location: { lat: pos.coords.latitude, lon: pos.coords.longitude },
        });
        setLocationStatus('已获取位置，刷新天气中...');
        refresh();
      },
      () => setLocationStatus('定位失败，请允许位置权限'),
    );
  };

  return (
    <div className="settings-page">
      <h2>设置</h2>

      <div className="setting-group">
        <label>宠物名字</label>
        <div className="setting-row">
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            maxLength={10}
          />
          <button onClick={handleRename}>保存</button>
        </div>
      </div>

      <div className="setting-group">
        <label>天气位置</label>
        <p className="setting-hint">用于获取当地天气，默认北京</p>
        <button className="location-btn" onClick={handleGetLocation}>
          获取当前位置
        </button>
        {locationStatus && <p className="location-status">{locationStatus}</p>}
      </div>
    </div>
  );
}

export default SettingsPage;
