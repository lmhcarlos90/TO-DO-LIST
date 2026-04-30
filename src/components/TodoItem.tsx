import type { Todo } from '../types';
import './TodoItem.css';

interface Props {
  todo: Todo;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
}

export function TodoItem({ todo, onToggle, onRemove }: Props) {
  return (
    <li className={'todo-item' + (todo.done ? ' completed' : '')}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      <span className="todo-text">{todo.text}</span>
      <button className="todo-delete" onClick={() => onRemove(todo.id)}>×</button>
    </li>
  );
}
