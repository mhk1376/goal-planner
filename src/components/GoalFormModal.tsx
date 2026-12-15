import React, { useState, useEffect } from 'react';
import { Goal, TIMEFRAMES, TimeframeId } from '../types';

interface GoalFormModalProps {
  goal: Goal | null;
  timeframe: TimeframeId;
  onSubmit: (data: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onClose: () => void;
}

export function GoalFormModal({ goal, timeframe, onSubmit, onClose }: GoalFormModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetDate, setTargetDate] = useState('');

  useEffect(() => {
    if (goal) {
      setTitle(goal.title);
      setDescription(goal.description);
      if (goal.targetDate) {
        setTargetDate(new Date(goal.targetDate).toISOString().split('T')[0]);
      }
    }
  }, [goal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      timeframe,
      title: title.trim(),
      description: description.trim(),
      targetDate: targetDate ? new Date(targetDate).getTime() : 0,
      isCompleted: goal?.isCompleted || false,
    });
  };

  const tf = TIMEFRAMES[timeframe];

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="goal-form-title">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="goal-form-title" className="modal-title">
            {goal ? 'ویرایش هدف' : `افزودن هدف ${tf.title}`}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="بستن">×</button>
        </div>
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label htmlFor="goal-title" className="form-label">عنوان هدف *</label>
            <input
              type="text"
              id="goal-title"
              className="form-input"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="مثال: یادگیری React"
              required
              autoFocus
              maxLength={100}
            />
          </div>

          <div className="form-group">
            <label htmlFor="goal-description" className="form-label">توضیحات</label>
            <textarea
              id="goal-description"
              className="form-textarea"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="توضیحات اضافی در مورد این هدف..."
              maxLength={500}
            />
          </div>

          <div className="form-group">
            <label htmlFor="goal-target-date" className="form-label">مهلت زمانی (اختیاری)</label>
            <input
              type="date"
              id="goal-target-date"
              className="form-input"
              value={targetDate}
              onChange={e => setTargetDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
        </form>
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>انصراف</button>
          <button type="submit" form="goal-form" className="btn btn-primary">
            {goal ? 'ذخیره تغییرات' : 'افزودن هدف'}
          </button>
        </div>
      </div>
    </div>
  );
}