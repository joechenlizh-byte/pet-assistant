import { useState } from 'react';
import { useHomework } from '../../context/HomeworkContext';
import './HomeworkForm.css';

function HomeworkForm({ onClose }) {
  const { addHomework } = useHomework();
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !deadline) return;
    addHomework({
      title: title.trim(),
      subject: subject.trim() || '',
      deadline: new Date(deadline).toISOString(),
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <form className="hw-form" onClick={e => e.stopPropagation()} onSubmit={handleSubmit}>
        <h3>添加作业</h3>
        <input
          type="text"
          placeholder="作业标题 *"
          value={title}
          onChange={e => setTitle(e.target.value)}
          autoFocus
        />
        <input
          type="text"
          placeholder="科目（可选）"
          value={subject}
          onChange={e => setSubject(e.target.value)}
        />
        <label>截止时间</label>
        <input
          type="datetime-local"
          value={deadline}
          onChange={e => setDeadline(e.target.value)}
        />
        <div className="hw-form-buttons">
          <button type="button" onClick={onClose}>取消</button>
          <button type="submit" disabled={!title.trim() || !deadline}>添加</button>
        </div>
      </form>
    </div>
  );
}

export default HomeworkForm;
