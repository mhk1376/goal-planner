import React from 'react';
import { Goal, TIMEFRAMES } from '../types';

interface GoalCardProps {
  goal: Goal;
  timeframe: typeof TIMEFRAMES[keyof typeof TIMEFRAMES];
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onToggle: () => void;
}

export function GoalCard({ goal, timeframe, onClick, onEdit, onDelete, onToggle }: GoalCardProps) {
  return (
    <article
      className={`list-item ${goal.isCompleted ? 'completed' : ''}`}
      onClick={onClick}
      style={{ '--item-color': timeframe.color }}
    >
      <div
        className={`item-checkbox ${goal.isCompleted ? 'checked' : ''}`}
        onClick={(e) => { e.stopPropagation(); onToggle(); }}
        role="checkbox"
        aria-checked={goal.isCompleted}
        aria-label={goal.isCompleted ? 'برچسب برداشتن' : 'تکمیل کردن'}
      >
        {goal.isCompleted && '✓'}
      </div>

      <div className="item-content">
        <h3 className="item-title">{goal.title}</h3>
        {goal.description && (
          <p className="item-description">{goal.description}</p>
        )}
        {goal.targetDate > 0 && (
          <div className="item-meta">
            <span>📅 مهلت: {new Date(goal.targetDate).toLocaleDateString('fa-IR')}</span>
          </div>
        )}
      </div>

      <div className="item-actions">
        <button
          className="item-action-btn"
          onClick={(e) => { e.stopPropagation(); onEdit(); }}
          aria-label="ویرایش هدف"
          title="ویرایش"
        >
          ✏️
        </button>
        <button
          className="item-action-btn delete"
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          aria-label="حذف هدف"
          title="حذف"
        >
          🗑️
        </button>
      </div>
    </article>
  );
}