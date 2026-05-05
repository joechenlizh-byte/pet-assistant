import { usePet } from '../../context/PetContext';
import './PetStats.css';

const STATS = [
  { key: 'hunger', label: '饱腹', emoji: '🍔' },
  { key: 'mood', label: '心情', emoji: '💖' },
  { key: 'energy', label: '精力', emoji: '⚡' },
];

function PetStats() {
  const { pet } = usePet();

  return (
    <div className="pet-stats">
      {STATS.map(s => (
        <div key={s.key} className="stat-row">
          <span className="stat-label">{s.emoji}</span>
          <div className="stat-bar-bg">
            <div
              className={`stat-bar-fill stat-bar--${s.key}`}
              style={{ width: `${pet[s.key]}%` }}
            />
          </div>
          <span className="stat-value">{pet[s.key]}</span>
        </div>
      ))}
    </div>
  );
}

export default PetStats;
