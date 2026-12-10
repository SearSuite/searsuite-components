"use client";

import { BreadcrumbItem } from './BreadcrumbItem.js';
import { IconButton } from './IconButton.js';
import type { NavLink } from './types.js';
import { UiIcon } from './UiIcon.js';

export interface BreadcrumbsProps {
  inline?: boolean;
  items: NavLink[];
  current?: string;
  onToggleSidebar?: () => void;
  sidebarCollapsed?: boolean;
}

export function Breadcrumbs({ inline = false, items, current, onToggleSidebar, sidebarCollapsed = false }: BreadcrumbsProps) {
  const trail = (
    <>
        {onToggleSidebar && (
          <IconButton
            className="searsuite-sidebar-toggle"
            onClick={onToggleSidebar}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <UiIcon name={sidebarCollapsed ? 'panelLeftOpen' : 'panelLeftClose'} size={18} />
          </IconButton>
        )}
        <nav className="searsuite-breadcrumbs" aria-label="Breadcrumb">
          {items.map((item, index) => <BreadcrumbItem key={`${item.href}-${item.label}`} item={item} separator={Boolean(current) || index < items.length - 1} />)}
          {current && <span className="searsuite-crumb-current" aria-current="page">{current}</span>}
        </nav>
    </>
  );
  if (inline) return <div className="searsuite-inline-breadcrumbs">{trail}</div>;
  return <div className="searsuite-subbar"><div className="searsuite-subbar-inner">{trail}</div></div>;
}
