import React from 'react';
import { Routes, Route  } from 'react-router-dom';
import TaskDetail from './components/TaskDetail';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  return (
    <div className='App'>
   
      <Routes>
        <Route path="/" element={<TaskList/>}/>
        <Route path="/task/:taskId" element={<TaskDetail/>}/>
      </Routes>
      </div>
    
  );
}

export default App;