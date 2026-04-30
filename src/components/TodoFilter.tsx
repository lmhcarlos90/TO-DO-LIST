import type { FilterType } from '../types';
import './TodoFilter.css';

interface Props {
  filter: FilterType;
  onChange: (f: FilterType) => void;
}

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'active', label: '未完成' },
  { key: 'completed', label: '已完成' },
];

export function TodoFilter({ filter, onChange }: Props) {
  return (
    <div className="todo-filter">
      {FILTERS.map(f => (
        <button
          key={f.key}
          className={filter === f.key ? 'active' : ''}
          onClick={() => onChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
