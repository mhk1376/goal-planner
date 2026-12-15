import React from 'react';

interface ConfirmDialogProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary';
}

export function ConfirmDialog({
  message,
  onConfirm,
  onCancel,
  confirmText = 'تایید',
  cancelText = 'انصراف',
  variant = 'danger',
}: ConfirmDialogProps) {
  return (
    <div className="modal-overlay" onClick={onCancel} role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '400px' }}>
        <div className="modal-header">
          <h2 id="confirm-title" className="modal-title">تایید عملیات</h2>
          <button className="modal-close" onClick={onCancel} aria-label="بستن">×</button>
        </div>
        <div className="modal-body">
          <p style={{ color: 'var(--text-primary)', lineHeight: 1.6 }}>{message}</p>
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>{cancelText}</button>
          <button
            type="button"
            className={`btn ${variant === 'danger' ? 'btn-primary' : 'btn-primary'}`}
            onClick={onConfirm}
            style={variant === 'danger' ? { backgroundColor: 'var(--high-color)' } : {}}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}