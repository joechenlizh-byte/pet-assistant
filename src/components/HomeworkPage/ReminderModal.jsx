import { useState, useEffect } from 'react';
import { useHomework } from '../../context/HomeworkContext';
import './ReminderModal.css';

function ReminderModal() {
  const { reminder, dismissReminder, snoozeReminder } = useHomework();
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    if (!reminder) return;
    const update = () => {
      const r = new Date(reminder.deadline).getTime() - Date.now();
      setRemaining(Math.max(0, Math.floor(r / 1000)));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [reminder]);

  if (!reminder) return null;

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  return (
    <div className="modal-overlay">
      <div className="reminder-modal">
        <div className="reminder-icon">⏰</div>
        <h3>作业快到截止时间了</h3>
        <p className="reminder-title">{reminder.title}</p>
        <p className="reminder-countdown">
          剩余 {minutes}:{String(seconds).padStart(2, '0')}
        </p>
        <div className="reminder-buttons">
          <button onClick={dismissReminder}>去完成</button>
          <button className="btn-snooze" onClick={() => snoozeReminder(reminder.id)}>
            10分钟后再提醒
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReminderModal;
