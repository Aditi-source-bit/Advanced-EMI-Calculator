import React from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <span className="theme-toggle__track" aria-hidden="true">
        <span className="theme-toggle__thumb">{isDark ? <FiMoon /> : <FiSun />}</span>
      </span>
    </button>
  );
}

export default React.memo(ThemeToggle);
