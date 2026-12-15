import React from 'react';

interface HeaderProps {
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
  onBack?: () => void;
  showBack?: boolean;
}

export function Header({ theme, onThemeToggle, onBack, showBack }: HeaderProps) {
  return (
    <header className="header">
      <div className="container header-content">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
          {showBack && onBack && (
            <button className="btn btn-icon" onClick={onBack} aria-label="بازگشت">
              ←
            </button>
          )}
          <h1 className="header-title">
            <span role="img" aria-label="هدف">🎯</span>
            برنامه‌ریز هدف
          </h1>
        </div>
        <div className="header-actions">
          <button
            className="btn btn-icon"
            onClick={onThemeToggle}
            aria-label={theme === 'light' ? 'حالت تاریک' : 'حالت روشن'}
            title={theme === 'light' ? 'حالت تاریک' : 'حالت روشن'}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </header>
  );
}