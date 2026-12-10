"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { Breadcrumbs } from './Breadcrumbs.js';
import { IconButton } from './IconButton.js';
import { UiIcon } from './UiIcon.js';
import { Header } from './Header.js';
import { Sidebar } from './Sidebar.js';
import { SidebarResizeHandle } from './SidebarResizeHandle.js';
import { SkipLink } from './SkipLink.js';

export interface WorkspacePage {
  href: string;
  title: string;
  group: string;
  content: ReactNode;
}

export interface WorkspaceLayoutProps {
  brand: string;
  title: string;
  pages: WorkspacePage[];
  currentHref: string;
  onSelect: (href: string) => void;
  action?: ReactNode;
  sidebarAction?: ReactNode;
  note?: ReactNode;
  children?: ReactNode;
}

export function WorkspaceLayout({ brand, title, pages, currentHref, onSelect, action, sidebarAction, note, children }: WorkspaceLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => setMobileOpen(false), [currentHref]);
  const current = pages.find(page => page.href === currentHref) ?? pages[0];
  if (!current) return null;

  const home = pages[0].href;
  const groups = [...new Set(pages.map(page => page.group))].map(label => ({
    label,
    links: pages.filter(page => page.group === label).map(page => ({ label: page.title, href: page.href })),
  }));
  const groupHome = pages.find(page => page.group === current.group)!.href;

  function navigate(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const href = (event.target as Element).closest('a')?.getAttribute('href');
    if (!href || !pages.some(page => page.href === href)) return;
    event.preventDefault();
    setMobileOpen(false);
    onSelect(href);
  }

  return <div className={'searsuite searsuite-workspace' + (collapsed ? ' searsuite-collapsed' : '')} onClick={navigate}>
    <SkipLink href="#workspace-main" />
    <Header brand={brand} brandHref={home} navigation={action} leading={
      <IconButton className="searsuite-menu-button" aria-label="Open navigation" aria-expanded={mobileOpen}
        onClick={() => setMobileOpen(true)}>
        <UiIcon name="menu" size={21} aria-hidden="true" />
      </IconButton>
    } />
    <div className="searsuite-shell searsuite-resizable-shell">
      <Sidebar title={title} titleAction={sidebarAction} ariaLabel={title} groups={groups} currentHref={current.href}
        footer={<IconButton className="searsuite-workspace-toggle" aria-expanded={!collapsed}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={() => setCollapsed(value => !value)}>
          <UiIcon name={collapsed ? 'panelLeftOpen' : 'panelLeftClose'} size={18} aria-hidden="true" />
        </IconButton>}
        open={mobileOpen} onClose={() => setMobileOpen(false)} />
      {!collapsed && <SidebarResizeHandle />}
      <main id="workspace-main" className="searsuite-main">
        <div className="searsuite-article-layout">
          <div className="searsuite-workspace-pages">
            <Breadcrumbs inline items={[{ label: title, href: home }, { label: current.group, href: groupHome }]} />
            {pages.map(page => <div key={page.href} hidden={page.href !== current.href}>{page.content}</div>)}
          </div>
          {note}
        </div>
      </main>
    </div>
    {mobileOpen && <button className="searsuite-mobile-scrim" type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
    {children}
  </div>;
}
