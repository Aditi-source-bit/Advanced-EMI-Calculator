import React from 'react';
import { FiBarChart2 } from 'react-icons/fi';
import ThemeToggle from '../ThemeToggle/ThemeToggle';

function Header({ theme, onToggleTheme }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Advanced EMI Calculator home">
        <span className="brand__mark" aria-hidden="true">
          <FiBarChart2 />
        </span>
        <span>
          <span className="brand__title">EMI Pro</span>
          <span className="brand__subtitle">Loan intelligence</span>
        </span>
      </a>
      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#calculator">Calculator</a>
        <a href="#schedule">Schedule</a>
        <a href="#features">Features</a>
      </nav>
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </header>
  );
}

export default React.memo(Header);
