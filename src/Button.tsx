"use client";

import type { ButtonHTMLAttributes } from 'react';

export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'action' | 'primary' | 'ghost' | 'feedback' | 'group';
  selected?: boolean;
  size?: ButtonSize;
}

export function Button({ variant = 'action', size, selected = false, className = '', type = 'button', ...props }: ButtonProps) {
  const variantClass = {
    action: 'searsuite-action-button',
    primary: 'searsuite-primary-button',
    ghost: 'searsuite-ghost-button',
    feedback: 'searsuite-feedback-button',
    group: 'searsuite-group-heading',
  }[variant];
  return <button {...props} type={type} data-searsuite-button-size={size} className={`${variantClass}${selected ? ' searsuite-selected' : ''}${className ? ` ${className}` : ''}`} />;
}
