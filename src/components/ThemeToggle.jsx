import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

function ThemeToggle() {
  const [currentTheme, setCurrentTheme] = useState('light');

  useEffect(() => {
    // Get system preference
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Check if there's a saved theme, otherwise use system preference
    const savedTheme = localStorage.getItem('theme');
    let initialTheme;
    
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
      initialTheme = savedTheme;
    } else {
      initialTheme = systemPrefersDark ? 'dark' : 'light';
    }
    
    setCurrentTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);
    localStorage.setItem('theme', initialTheme);
  }, []);

  const handleThemeToggle = () => {
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    setCurrentTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleThemeToggle();
    }
  };

  const CurrentIcon = currentTheme === 'light' ? Sun : Moon;

  return (
    <button
      onClick={handleThemeToggle}
      onKeyDown={handleKeyDown}
      className="p-2 text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 rounded"
      aria-label={`Switch to ${currentTheme === 'light' ? 'dark' : 'light'} theme`}
      title={`Current theme: ${currentTheme}. Click to switch to ${currentTheme === 'light' ? 'dark' : 'light'} theme.`}
    >
      <CurrentIcon className="h-5 w-5" />
    </button>
  );
}

export default ThemeToggle;