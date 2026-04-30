import { useState } from 'react';
import './TodoInput.css';

interface Props {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: Props) {
  const [value, setValue] = useState('');

  const handleAdd = () => {
    const text = value.trim();
    if (!text) return;
    onAdd(text);
    setValue('');
  };

  return (
    <div className="todo-input">
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleAdd()}
        placeholder="输入待办事项..."
        autoFocus
      />
      <button onClick={handleAdd}>添加</button>
    </div>
  );
}
