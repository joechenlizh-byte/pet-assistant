import { useState } from 'react';
import HomeworkList from './HomeworkList';
import HomeworkForm from './HomeworkForm';
import ReminderModal from './ReminderModal';
import './HomeworkPage.css';

function HomeworkPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="homework-page">
      <div className="hw-header">
        <h2>作业列表</h2>
      </div>
      <HomeworkList />
      <button className="add-btn" onClick={() => setShowForm(true)}>+</button>
      {showForm && <HomeworkForm onClose={() => setShowForm(false)} />}
      <ReminderModal />
    </div>
  );
}

export default HomeworkPage;
