import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  timeframe: { color: string };
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onToggle: () => void;
}

export function ProjectCard({ project, timeframe, onClick, onEdit, onDelete, onToggle }: ProjectCardProps) {
  return (
    <article
      className={`list-item ${project.isCompleted ? 'completed' : ''}`}
      onClick={onClick}
      style={{ '--item-color': timeframe.color }}
    >
      <div
        className={`item-checkbox ${project.isCompleted ? 'checked' : ''}`}
        onClick={(e) => { e.stopPropagation(); onToggle(); }}
        role="checkbox"
        aria-checked={project.isCompleted}
        aria-label={project.isCompleted ? 'برچسب برداشتن' : 'تکمیل کردن'}
        style={{ backgroundColor: project.isCompleted ? timeframe.color : 'transparent', borderColor: project.isCompleted ? timeframe.color : 'var(--border-color)' }}
      >
        {project.isCompleted && '✓'}
      </div>

      <div className="item-content" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', flex: 1, minWidth: 0 }}>
        <div
          style={{
            width: '12px',
            height: '12px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: project.color,
            flexShrink: 0,
          }}
          aria-hidden="true"
        />
        <div style={{ minWidth: 0 }}>
          <h3 className="item-title">{project.title}</h3>
          {project.description && (
            <p className="item-description">{project.description}</p>
          )}
        </div>
      </div>

      <div className="item-actions">
        <button
          className="item-action-btn"
          onClick={(e) => { e.stopPropagation(); onEdit(); }}
          aria-label="ویرایش پروژه"
          title="ویرایش"
        >
          ✏️
        </button>
        <button
          className="item-action-btn delete"
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          aria-label="حذف پروژه"
          title="حذف"
        >
          🗑️
        </button>
      </div>
    </article>
  );
}