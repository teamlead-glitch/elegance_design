'use client';
import Icon from './Icon';
import { Check } from './ui';

export function FilterGroup({ title, options, selected, onToggle }) {
  return (
    <details className="filter-group" open>
      <summary>{title}<Icon name="chevron-down" size={16} /></summary>
      <div style={{ paddingBottom: 12, display: 'grid', gap: 2 }}>
        {options.map((o) => (
          <Check key={o.value} checked={selected.includes(o.value)} onChange={() => onToggle(o.value)} count={o.count}>{o.label}</Check>
        ))}
      </div>
    </details>
  );
}

export const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
