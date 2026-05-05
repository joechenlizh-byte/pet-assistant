import { useState } from 'react';

function App() {
  const [tab, setTab] = useState('pet');

  return (
    <div className="app">
      <div className="page-container">
        {tab === 'pet' && <div>宠物页</div>}
        {tab === 'homework' && <div>作业页</div>}
        {tab === 'settings' && <div>设置页</div>}
      </div>
      <nav className="nav-bar">
        <button onClick={() => setTab('pet')}>宠物</button>
        <button onClick={() => setTab('homework')}>作业</button>
        <button onClick={() => setTab('settings')}>设置</button>
      </nav>
    </div>
  );
}

export default App;
