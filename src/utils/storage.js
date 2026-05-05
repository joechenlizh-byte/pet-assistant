const KEYS = {
  PET: 'pet_state',
  HOMEWORKS: 'homeworks',
  SETTINGS: 'settings',
};

export function load(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function loadPetState() {
  return load(KEYS.PET) || {
    name: '小团子',
    hunger: 80,
    mood: 80,
    energy: 80,
    lastUpdate: Date.now(),
  };
}

export function savePetState(state) {
  save(KEYS.PET, { ...state, lastUpdate: Date.now() });
}

export function loadHomeworks() {
  return load(KEYS.HOMEWORKS) || [];
}

export function saveHomeworks(homeworks) {
  save(KEYS.HOMEWORKS, homeworks);
}

export function loadSettings() {
  return load(KEYS.SETTINGS) || {
    location: null,
  };
}

export function saveSettings(settings) {
  save(KEYS.SETTINGS, settings);
}
