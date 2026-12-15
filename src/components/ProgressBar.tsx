import React from 'react';

interface ProgressBarProps {
  progress: number; // 0 to 1
  color?: string;
  height?: number;
  showLabel?: boolean;
}

export function ProgressBar({ progress, color = 'var(--primary)', height = 8, showLabel = false }: ProgressBarProps) {
  const percentage = Math.round(Math.max(0, Math.min(1, progress)) * 100);

  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`پیشرفت ${percentage} درصد`}
      style={{ height }}
    >
      <div
        className="progress-bar-fill"
        style={{
          width: `${percentage}%`,
          backgroundColor: color,
        }}
      />
    </div>
  );
}