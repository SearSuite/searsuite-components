"use client";

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Button, type ButtonSize } from './Button.js';

export function TextField({ label, name, required, maxLength }: {
  label: string; name: string; required?: boolean; maxLength?: number;
}) {
  return <label className="searsuite-form-field">{label}
    <input name={name} required={required} pattern={required ? '.*\\S.*' : undefined} maxLength={maxLength} autoComplete="off" />
  </label>;
}

export { Select as SelectField } from './Select.js';

export interface FormDialogProps {
  title: string;
  submitLabel: string;
  cancelLabel?: string;
  buttonSize?: ButtonSize;
  children: ReactNode;
  onSubmit: (data: FormData) => void;
  onClose: () => void;
}

export function ActionForm({ title, submitLabel, cancelLabel = 'Cancel', children, onSubmit, onClose, headingId, buttonSize = 'medium' }: FormDialogProps & { headingId?: string }) {
  return <form onSubmit={event => {
      event.preventDefault();
      onSubmit(new FormData(event.currentTarget));
    }}>
      <h2 id={headingId}>{title}</h2>
      {children}
      <div className="searsuite-dialog-actions">
        <Button size={buttonSize} variant="ghost" onClick={onClose}>{cancelLabel}</Button>
        <Button size={buttonSize} variant="primary" type="submit">{submitLabel}</Button>
      </div>
    </form>;
}

export function FormDialog(props: FormDialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);
  return <dialog className="searsuite-form-dialog" ref={dialog} aria-labelledby={titleId} onCancel={props.onClose}>
    <ActionForm {...props} headingId={titleId} />
  </dialog>;
}
