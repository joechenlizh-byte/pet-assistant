import { usePet } from '../../context/PetContext';
import './PetDisplay.css';

function PetDisplay() {
  const { pet, getPetState } = usePet();
  const state = getPetState();

  return (
    <div className="pet-container">
      <div className="pet-name">{pet.name}</div>
      <div className={`pet-body pet--${state}`}>
        <div className="pet-shadow" />
        <div className="pet-blob">
          <div className="pet-eyes">
            <div className="eye eye-left">
              <div className="pupil" />
            </div>
            <div className="eye eye-right">
              <div className="pupil" />
            </div>
          </div>
          <div className="pet-mouth" />
          <div className="pet-cheek cheek-left" />
          <div className="pet-cheek cheek-right" />
        </div>
      </div>
    </div>
  );
}

export default PetDisplay;
