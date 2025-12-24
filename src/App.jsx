import { Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/glass-theme.css'; // Global glass styles

function App() {
  // Theme state: default to 'light' or system preference
  const [theme, setTheme] = useState('light');

  // Apply theme attribute to body
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`app-wrapper ${theme}`}>
      <button
        onClick={toggleTheme}
        className="glass-btn"
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          padding: '0.5rem 1rem'
        }}
      >
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>

      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/students/:id" element={<StudentDetail />} />
      </Routes>
    </div>
  )
}

export default App
