import { useApp } from '../context/AppContext';

const ThemeToggle = () => {
  const { darkMode, setDarkMode } = useApp();

  return (
    <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
      {darkMode ? '☀️' : '🌙'}
    </button>
  );
};

export default ThemeToggle;