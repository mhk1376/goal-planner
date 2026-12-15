import React from 'react';
import { Task, TASK_PRIORITIES } from '../types';

interface TaskCardProps {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
  onToggle: () => void;
}

export function TaskCard({ task, onEdit, onDelete, onToggle }: TaskCardProps) {
  const priorityInfo = TASK_PRIORITIES[task.priority];

  return (
    <article
      className={`list-item ${task.isCompleted ? 'completed' : ''}`}
      style={{
        '--item-color': priorityInfo.color,
        borderLeft: `4px solid ${priorityInfo.color}`,
      }}
    >
      <div
        className={`item-checkbox ${task.isCompleted ? 'checked' : ''}`}
        onClick={(e) => { e.stopPropagation(); onToggle(); }}
        role="checkbox"
        aria-checked={task.isCompleted}
        aria-label={task.isCompleted ? 'برچسب برداشتن' : 'تکمیل کردن'}
        style={{
          backgroundColor: task.isCompleted ? priorityInfo.color : 'transparent',
          borderColor: task.isCompleted ? priorityInfo.color : 'var(--border-color)',
        }}
      >
        {task.isCompleted && '✓'}
      </div>

      <div className="item-content">
        <h3 className="item-title">{task.title}</h3>
        {task.description && (
          <p className="item-description">{task.description}</p>
        )}
        <div className="item-meta" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-sm)', marginTop: 'var(--space-xs)' }}>
          {task.dueDate > 0 && (
            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', color: task.dueDate < Date.now() && !task.isCompleted ? 'var(--high-color)' : 'var(--text-muted)' }}>
              📅 {new Date(task.dueDate).toLocaleDateString('fa-IR')}
              {task.dueDate < Date.now() && !task.isCompleted && ' (منقضی شده)'}
            </span>
          )}
          <span className="item-priority" style={{ backgroundColor: priorityInfo.bgColor, color: priorityInfo.color }}>
            {priorityInfo.label}
          </span>
        </div>
      </div>

      <div className="item-actions">
        <button
          className="item-action-btn"
          onClick={(e) => { e.stopPropagation(); onEdit(); }}
          aria-label="ویرایش وظیفه"
          title="ویرایش"
        >
          ✏️
        </button>
        <button
          className="item-action-btn delete"
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          aria-label="حذف وظیفه"
          title="حذف"
        >
          🗑️
        </button>
      </div>
    </article>
  );
}