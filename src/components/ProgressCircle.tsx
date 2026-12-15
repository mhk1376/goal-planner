import React from 'react';

interface ProgressCircleProps {
  progress: number; // 0 to 1
  color?: string;
  size?: number;
  strokeWidth?: number;
}

export function ProgressCircle({ progress, color = 'var(--primary)', size = 48, strokeWidth = 4 }: ProgressCircleProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.max(0, Math.min(1, progress)));
  const percentage = Math.round(progress * 100);

  return (
    <div
      className="progress-circle"
      style={{
        width: size,
        height: size,
        '--progress-color': color,
        '--progress': progress,
      }}
      role="img"
      aria-label={`پیشرفت ${percentage} درصد`}
    >
      <svg viewBox={`0 0 ${size} ${size}`}>
        <circle
          className="bg-circle"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className="progress-circle-fill"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          style={{
            stroke: color,
            strokeDasharray: circumference,
            strokeDashoffset: offset,
          }}
        />
      </svg>
      <span className="progress-text">{percentage}%</span>
    </div>
  );
}