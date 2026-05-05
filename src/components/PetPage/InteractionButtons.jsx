import { useState } from 'react';
import { usePet } from '../../context/PetContext';
import './InteractionButtons.css';

const ACTIONS = [
  { key: 'feed', label: '喂食', emoji: '🍖', handler: 'feed' },
  { key: 'pet', label: '抚摸', emoji: '🤚', handler: 'pet_' },
  { key: 'play', label: '玩耍', emoji: '🎾', handler: 'play' },
  { key: 'rest', label: '休息', emoji: '😴', handler: 'rest' },
];

function InteractionButtons() {
  const pet = usePet();
  const [animating, setAnimating] = useState(null);

  const handleAction = (key, handler) => {
    setAnimating(key);
    pet[handler]();
    setTimeout(() => setAnimating(null), 600);
  };

  return (
    <div className="interaction-buttons">
      {ACTIONS.map(a => (
        <button
          key={a.key}
          className={`ibtn ${animating === a.key ? 'ibtn--active' : ''}`}
          onClick={() => handleAction(a.key, a.handler)}
        >
          <span className="ibtn-emoji">{a.emoji}</span>
          <span className="ibtn-label">{a.label}</span>
          {animating === a.key && <span className="ibtn-particle">❤️</span>}
        </button>
      ))}
    </div>
  );
}

export default InteractionButtons;
