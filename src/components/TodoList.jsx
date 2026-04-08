import { useState } from 'react';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, done: false }]);
    setInput('');
  };

  const toggle = (id) =>
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const remove = (id) =>
    setTodos(todos.filter(t => t.id !== id));

  return (
    <div>
      <h2>Todo List</h2>
      <form onSubmit={addTodo}>
        <input
          placeholder="Add todo..."
          value={input}
          onChange={e => setInput(e.target.value)}
          aria-label="todo-input"
        />
        <button type="submit">Add</button>
      </form>
      <ul data-testid="todo-list">
        {todos.map(todo => (
          <li key={todo.id} data-testid="todo-item">
            <span
              style={{ textDecoration: todo.done ? 'line-through' : 'none', cursor: 'pointer' }}
              onClick={() => toggle(todo.id)}
              data-testid="todo-text"
            >
              {todo.text}
            </span>
            <button onClick={() => remove(todo.id)} aria-label="delete">✕</button>
          </li>
        ))}
      </ul>
      <p data-testid="todo-count">{todos.length} items</p>
    </div>
  );
}