import Counter from './components/Counter';
import LoginForm from './components/LoginForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>React Testing Demo</h1>
      <div className="grid">
        <div className="section">
          <Counter />
        </div>
        <div className="section">
          <LoginForm onLogin={(data) => alert(`Logged in as ${data.email}`)} />
        </div>
        <div className="section">
          <TodoList />
        </div>
      </div>
    </div>
  );
}

export default App;