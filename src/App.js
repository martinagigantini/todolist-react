import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (input.trim() !== '') {
      setTasks([...tasks, { text: input, done: false }]);
      setInput('');
    }
  };

  const toggleDone = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].removing = true;
    setTasks([...newTasks]);

    setTimeout(() => {
      const updatedTasks = [...newTasks];
      updatedTasks.splice(index, 1);
      setTasks(updatedTasks);
    }, 300);
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.done;
    if (filter === 'completed') return task.done;
    return true;
  });

  return (
    <div className="App">
      <h1>To-Do List ✨</h1>

      <div className="input-container">
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Aggiungi un task..."
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
        />
        <button onClick={addTask}>➕</button>
      </div>

      <div className="filter-buttons">
        <button onClick={() => setFilter('all')} className={filter==='all'?'active':''}>Tutti</button>
        <button onClick={() => setFilter('active')} className={filter==='active'?'active':''}>Attivi</button>
        <button onClick={() => setFilter('completed')} className={filter==='completed'?'active':''}>Completati</button>
      </div>

      <ul>
        {filteredTasks.map((task, index) => (
          <li key={index} className={`${task.done ? 'done' : ''} ${task.removing ? 'removing' : ''}`}>
            <span 
              onClick={() => toggleDone(index)}
              className="task-text"
            >
              {task.done ? '✅ ' : '📝 '}
              {task.text}
            </span>
            <button className="delete-btn" onClick={() => deleteTask(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
