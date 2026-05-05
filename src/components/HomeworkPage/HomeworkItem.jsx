import { useRef } from 'react';
import { useHomework } from '../../context/HomeworkContext';
import { usePet } from '../../context/PetContext';
import './HomeworkItem.css';

function formatDeadline(isoStr) {
  const d = new Date(isoStr);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  const time = d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  if (isToday) return `今天 ${time}`;
  return `${d.getMonth() + 1}/${d.getDate()} ${time}`;
}

function HomeworkItem({ homework }) {
  const { toggleComplete, deleteHomework } = useHomework();
  const { addMood } = usePet();
  const completeCountRef = useRef(0);
  const todayRef = useRef(new Date().toDateString());

  const handleToggle = () => {
    const wasJustCompleted = !homework.completed;
    toggleComplete(homework.id);
    if (wasJustCompleted) {
      const today = new Date().toDateString();
      if (todayRef.current !== today) {
        todayRef.current = today;
        completeCountRef.current = 0;
      }
      if (completeCountRef.current < 3) {
        completeCountRef.current++;
        addMood(5);
      }
    }
  };

  const overdue = new Date(homework.deadline).getTime() < Date.now() && !homework.completed;

  return (
    <div className={`hw-item ${homework.completed ? 'hw-item--done' : ''} ${overdue ? 'hw-item--overdue' : ''}`}>
      <button className="hw-checkbox" onClick={handleToggle}>
        {homework.completed ? '✅' : '⬜'}
      </button>
      <div className="hw-content">
        <div className="hw-title">{homework.title}</div>
        <div className="hw-meta">
          {homework.subject && <span className="hw-subject">{homework.subject}</span>}
          <span className="hw-deadline">{formatDeadline(homework.deadline)}</span>
        </div>
      </div>
      <button className="hw-delete" onClick={() => deleteHomework(homework.id)}>🗑️</button>
    </div>
  );
}

export default HomeworkItem;
