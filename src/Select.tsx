"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { UiIcon } from './UiIcon.js';

export interface SelectProps {
  label: string;
  name: string;
  options: readonly string[];
}

export function Select({ label, name, options }: SelectProps) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState(options[0]);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const search = useRef({ text: '', time: 0 });
  const selectedIndex = Math.max(0, options.indexOf(selection));
  const value = options[selectedIndex];
  const activeIndex = Math.min(active, options.length - 1);

  useEffect(() => {
    const trigger = button.current!;
    const panel = list.current!;
    const form = trigger.form;
    function position() {
      if (!panel.matches(':popover-open')) return;
      const rect = trigger.getBoundingClientRect();
      const height = document.documentElement.clientHeight;
      const below = height - rect.bottom - 8;
      const above = rect.top - 8;
      panel.style.width = rect.width + 'px';
      const upwards = below < Math.min(panel.scrollHeight + 2, 240) && above > below;
      panel.style.maxHeight = Math.max(0, Math.min(upwards ? above : below, 240)) + 'px';
      panel.style.left = rect.left + 'px';
      panel.style.top = (upwards ? rect.top - 4 - panel.offsetHeight : rect.bottom + 4) + 'px';
      panel.style.visibility = 'visible';
    }
    function sync() {
      setOpen(panel.matches(':popover-open'));
      position();
    }
    function reset() {
      setSelection(options[0]);
      panel.hidePopover();
    }
    function clearPlacement() {
      panel.style.removeProperty('visibility');
    }
    panel.addEventListener('beforetoggle', clearPlacement);
    panel.addEventListener('toggle', sync);
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    form?.addEventListener('reset', reset);
    return () => {
      panel.removeEventListener('beforetoggle', clearPlacement);
      panel.removeEventListener('toggle', sync);
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
      form?.removeEventListener('reset', reset);
    };
  }, [options]);

  useEffect(() => {
    if (open) list.current?.children[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  function choose(index: number) {
    setSelection(options[index]);
    list.current?.hidePopover();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const panel = list.current!;
    const expanded = panel.matches(':popover-open');
    const index = expanded ? activeIndex : selectedIndex;
    let next = index;
    switch (event.key) {
      case 'ArrowDown': next = Math.min(index + 1, options.length - 1); break;
      case 'ArrowUp': next = Math.max(index - 1, 0); break;
      case 'Home': next = 0; break;
      case 'End': next = options.length - 1; break;
      case 'Enter':
      case ' ':
        if (!expanded) return;
        event.preventDefault();
        choose(index);
        return;
      case 'Tab':
        if (expanded) choose(index);
        return;
      case 'Escape':
        if (!expanded) return;
        event.preventDefault();
        event.stopPropagation();
        panel.hidePopover();
        return;
      default: {
        if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
        const now = Date.now();
        const key = event.key.toLowerCase();
        const prefix = now - search.current.time < 600 ? search.current.text + key : key;
        search.current = { text: prefix, time: now };
        const query = [...prefix].every(char => char === key) ? key : prefix;
        const start = query.length === 1 ? index + 1 : index;
        const match = options.findIndex((_, offset) => options[(start + offset) % options.length].toLowerCase().startsWith(query));
        if (match < 0) return;
        next = (start + match) % options.length;
      }
    }
    event.preventDefault();
    setActive(next);
    if (!expanded) panel.showPopover();
  }

  return <div className="searsuite-form-field">
    <label id={id + '-label'} htmlFor={id}>{label}</label>
    <input type="hidden" name={name} value={value ?? ''} disabled={!options.length} />
    <button ref={button} id={id} type="button" className="searsuite-select-trigger" role="combobox"
      aria-labelledby={id + '-label'} aria-haspopup="listbox" aria-expanded={open} aria-controls={id + '-list'}
      aria-activedescendant={open && activeIndex >= 0 ? id + '-option-' + activeIndex : undefined}
      disabled={!options.length} popoverTarget={id + '-list'}
      onClick={() => setActive(selectedIndex)} onKeyDown={onKeyDown}
      onBlur={() => list.current?.hidePopover()}>
      {value}<UiIcon name="chevronDown" size={16} aria-hidden="true" />
    </button>
    <div ref={list} id={id + '-list'} className="searsuite-select-list" popover="auto"
      role="listbox" aria-labelledby={id + '-label'} onMouseDown={event => event.preventDefault()}>
      {options.map((option, index) => <div key={index} role="option" id={id + '-option-' + index}
        aria-selected={index === selectedIndex} data-active={index === activeIndex || undefined}
        onClick={() => choose(index)}>
        {option}{index === selectedIndex && <UiIcon name="check" size={16} aria-hidden="true" />}
      </div>)}
    </div>
  </div>;
}
