import React from 'react';
import { useAppContext } from '../context/AppContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useAppContext();

  return (
    <div className="theme-toggle">
      <button onClick={toggleTheme} className={`toggle-btn ${theme}`}>
        {theme === 'light' ? 'Темна тема' : 'Світла тема'}
      </button>
    </div>
  );
};

export default React.memo(ThemeToggle);
