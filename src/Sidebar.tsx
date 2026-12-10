"use client";

import type { ReactNode } from 'react';
import { IconButton } from './IconButton.js';
import { NavItem } from './NavItem.js';
import { SidebarGroup } from './SidebarGroup.js';
import type { NavGroup, NavLink } from './types.js';
import { UiIcon } from './UiIcon.js';

export interface SidebarProps {
  title: string;
  titleAction?: ReactNode;
  footer?: ReactNode;
  groups?: NavGroup[];
  links?: NavLink[];
  currentHref?: string;
  ariaLabel?: string;
  open?: boolean;
  onClose?: () => void;
  onNavigate?: () => void;
}

export function Sidebar({ title, titleAction, footer, groups = [], links = [], currentHref, ariaLabel = 'Documentation navigation', open = false, onClose, onNavigate }: SidebarProps) {
  return (
    <aside className={`searsuite-sidebar${open ? ' searsuite-sidebar-open' : ''}`} aria-label={ariaLabel}>
      <div className="searsuite-mobile-sidebar-head">
        <strong>{title}</strong>
        {onClose && <IconButton aria-label="Close navigation" onClick={onClose}><UiIcon name="close" size={20} /></IconButton>}
      </div>
      <div className="searsuite-sidebar-scroll">
        <div className={titleAction ? 'searsuite-sidebar-title searsuite-sidebar-title-action' : 'searsuite-sidebar-title'}>
          <span>{title}</span>{titleAction}
        </div>
        <nav aria-label={title}>
          {links.map(link => <NavItem key={`${link.href}-${link.label}`} link={link} current={link.href === currentHref} onNavigate={onNavigate} />)}
          {groups.map(group => <SidebarGroup key={group.label} group={group} currentHref={currentHref} onNavigate={onNavigate} />)}
        </nav>
      </div>
      {footer && <div className="searsuite-sidebar-footer">{footer}</div>}
    </aside>
  );
}
