import React, { useState, useEffect } from 'react';
import { Project } from '../types';

const PROJECT_COLORS = [
  '#607D8B', '#E91E63', '#9C27B0', '#673AB7',
  '#3F51B5', '#2196F3', '#03A9F4', '#00BCD4',
  '#009688', '#4CAF50', '#8BC34A', '#CDDC39',
  '#FFEB3B', '#FFC107', '#FF9800', '#FF5722',
];

interface ProjectFormModalProps {
  project: Project | null;
  goalId: string;
  onSubmit: (data: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onClose: () => void;
}

export function ProjectFormModal({ project, goalId, onSubmit, onClose }: ProjectFormModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState(PROJECT_COLORS[0]);

  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setDescription(project.description);
      setColor(project.color);
    }
  }, [project]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      goalId,
      title: title.trim(),
      description: description.trim(),
      color,
      isCompleted: project?.isCompleted || false,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="project-form-title">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="project-form-title" className="modal-title">
            {project ? 'ویرایش پروژه' : 'افزودن پروژه جدید'}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="بستن">×</button>
        </div>
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label htmlFor="project-title" className="form-label">عنوان پروژه *</label>
            <input
              type="text"
              id="project-title"
              className="form-input"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="مثال: طراحی صفحه اصلی"
              required
              autoFocus
              maxLength={100}
            />
          </div>

          <div className="form-group">
            <label htmlFor="project-description" className="form-label">توضیحات</label>
            <textarea
              id="project-description"
              className="form-textarea"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="توضیحات اضافی در مورد این پروژه..."
              maxLength={500}
            />
          </div>

          <div className="form-group">
            <label className="form-label">رنگ پروژه</label>
            <div className="color-picker" role="radiogroup" aria-label="انتخاب رنگ پروژه">
              {PROJECT_COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  className={`color-option ${color === c ? 'selected' : ''}`}
                  style={{ backgroundColor: c }}
                  onClick={() => setColor(c)}
                  role="radio"
                  aria-checked={color === c}
                  aria-label={`رنگ ${c}`}
                />
              ))}
            </div>
          </div>
        </form>
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>انصراف</button>
          <button type="submit" form="project-form" className="btn btn-primary">
            {project ? 'ذخیره تغییرات' : 'افزودن پروژه'}
          </button>
        </div>
      </div>
    </div>
  );
}