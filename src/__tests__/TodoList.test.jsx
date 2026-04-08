import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoList from '../components/TodoList';

// 4. Integration Tests - TodoList
describe('TodoList Integration Tests', () => {

  test('renders empty list initially', () => {
    render(<TodoList />);
    expect(screen.getByTestId('todo-list').children).toHaveLength(0);
    expect(screen.getByTestId('todo-count')).toHaveTextContent('0 items');
  });

  test('adds a new todo', async () => {
    render(<TodoList />);
    await userEvent.type(screen.getByLabelText('todo-input'), 'Buy groceries');
    fireEvent.click(screen.getByText('Add'));
    expect(screen.getByTestId('todo-text')).toHaveTextContent('Buy groceries');
    expect(screen.getByTestId('todo-count')).toHaveTextContent('1 items');
  });

  test('does not add empty todo', async () => {
    render(<TodoList />);
    fireEvent.click(screen.getByText('Add'));
    expect(screen.getByTestId('todo-list').children).toHaveLength(0);
  });

  test('toggles todo done state', async () => {
    render(<TodoList />);
    await userEvent.type(screen.getByLabelText('todo-input'), 'Test task');
    fireEvent.click(screen.getByText('Add'));
    const todoText = screen.getByTestId('todo-text');
    expect(todoText).toHaveStyle('text-decoration: none');
    fireEvent.click(todoText);
    expect(todoText).toHaveStyle('text-decoration: line-through');
  });

  test('removes a todo', async () => {
    render(<TodoList />);
    await userEvent.type(screen.getByLabelText('todo-input'), 'Delete me');
    fireEvent.click(screen.getByText('Add'));
    expect(screen.getAllByTestId('todo-item')).toHaveLength(1);
    fireEvent.click(screen.getByLabelText('delete'));
    expect(screen.queryAllByTestId('todo-item')).toHaveLength(0);
  });

  test('adds multiple todos', async () => {
    render(<TodoList />);
    for (const text of ['Task 1', 'Task 2', 'Task 3']) {
      await userEvent.type(screen.getByLabelText('todo-input'), text);
      fireEvent.click(screen.getByText('Add'));
    }
    expect(screen.getAllByTestId('todo-item')).toHaveLength(3);
    expect(screen.getByTestId('todo-count')).toHaveTextContent('3 items');
  });
});