"use client";

import type { ButtonHTMLAttributes } from 'react';

import type { ButtonSize } from './Button.js';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label': string;
  size?: ButtonSize;
}

export function IconButton({ size, className = '', type = 'button', ...props }: IconButtonProps) {
  return <button {...props} type={type} data-searsuite-button-size={size} className={`searsuite-icon-button${className ? ` ${className}` : ''}`} />;
}
