import React from 'react';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      className="btn btn-icon"
      onClick={onToggle}
      aria-label={theme === 'light' ? 'حالت تاریک' : 'حالت روشن'}
      title={theme === 'light' ? 'حالت تاریک' : 'حالت روشن'}
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}