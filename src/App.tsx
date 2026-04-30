import { useTodos } from './hooks/useTodos';
import { TodoInput } from './components/TodoInput';
import { TodoFilter } from './components/TodoFilter';
import { TodoList } from './components/TodoList';
import './App.css';

export default function App() {
  const { todos, filter, setFilter, filteredTodos, addTodo, toggleTodo, removeTodo, activeCount } = useTodos();

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1><span className="gradient-text">TODO</span></h1>
          <p className="subtitle">待办清单</p>
        </header>
        <TodoInput onAdd={addTodo} />
        <TodoFilter filter={filter} onChange={setFilter} />
        <p className="stats">
          <span className="stat-badge">{activeCount}</span>
          <span className="stat-label">进行中 · 共 {todos.length} 项</span>
        </p>
        <TodoList todos={filteredTodos} onToggle={toggleTodo} onRemove={removeTodo} />
      </div>
    </div>
  );
}
