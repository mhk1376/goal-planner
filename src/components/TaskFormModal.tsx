import React, { useState, useEffect } from 'react';
import { Task, TaskPriority, TASK_PRIORITIES } from '../types';

interface TaskFormModalProps {
  task: Task | null;
  projectId: string;
  onSubmit: (data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onClose: () => void;
}

export function TaskFormModal({ task, projectId, onSubmit, onClose }: TaskFormModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      if (task.dueDate) {
        setDueDate(new Date(task.dueDate).toISOString().split('T')[0]);
      }
      setPriority(task.priority);
    }
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      projectId,
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate ? new Date(dueDate).getTime() : 0,
      priority,
      isCompleted: task?.isCompleted || false,
      completedAt: task?.isCompleted ? (task.completedAt || Date.now()) : 0,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="task-form-title">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="task-form-title" className="modal-title">
            {task ? 'ویرایش وظیفه' : 'افزودن وظیفه جدید'}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="بستن">×</button>
        </div>
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label htmlFor="task-title" className="form-label">عنوان وظیفه *</label>
            <input
              type="text"
              id="task-title"
              className="form-input"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="مثال: نوشتن کامپوننت Header"
              required
              autoFocus
              maxLength={100}
            />
          </div>

          <div className="form-group">
            <label htmlFor="task-description" className="form-label">توضیحات</label>
            <textarea
              id="task-description"
              className="form-textarea"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="توضیحات اضافی در مورد این وظیفه..."
              maxLength={500}
            />
          </div>

          <div className="form-group">
            <label htmlFor="task-due-date" className="form-label">مهلت زمانی (اختیاری)</label>
            <input
              type="date"
              id="task-due-date"
              className="form-input"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">اولویت</label>
            <div className="priority-selector" role="radiogroup" aria-label="انتخاب اولویت">
              {(Object.keys(TASK_PRIORITIES) as TaskPriority[]).map(p => {
                const info = TASK_PRIORITIES[p];
                return (
                  <button
                    key={p}
                    type="button"
                    className={`priority-option ${priority === p ? 'selected' : ''}`}
                    style={{
                      '--priority-color': info.color,
                      '--priority-bg': info.bgColor,
                    }}
                    onClick={() => setPriority(p)}
                    role="radio"
                    aria-checked={priority === p}
                    aria-label={`اولویت ${info.label}`}
                  >
                    {info.label}
                  </button>
                );
              })}
            </div>
          </div>
        </form>
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>انصراف</button>
          <button type="submit" form="task-form" className="btn btn-primary">
            {task ? 'ذخیره تغییرات' : 'افزودن وظیفه'}
          </button>
        </div>
      </div>
    </div>
  );
}