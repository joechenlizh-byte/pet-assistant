import { useHomework } from '../context/HomeworkContext';
import './NavBar.css';

const TABS = [
  { key: 'pet', label: '宠物', icon: '🐾' },
  { key: 'homework', label: '作业', icon: '📝' },
  { key: 'settings', label: '设置', icon: '⚙️' },
];

function NavBar({ activeTab, onTabChange }) {
  const { getOverdueCount } = useHomework();
  const overdue = getOverdueCount();

  return (
    <nav className="nav-bar">
      {TABS.map(tab => (
        <button
          key={tab.key}
          className={`nav-btn ${activeTab === tab.key ? 'active' : ''}`}
          onClick={() => onTabChange(tab.key)}
        >
          <span className="nav-icon">{tab.icon}</span>
          <span className="nav-label">{tab.label}</span>
          {tab.key === 'homework' && overdue > 0 && (
            <span className="badge">{overdue}</span>
          )}
        </button>
      ))}
    </nav>
  );
}

export default NavBar;
