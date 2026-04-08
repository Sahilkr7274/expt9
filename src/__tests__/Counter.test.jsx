import { render, screen, fireEvent } from '@testing-library/react';
import Counter from '../components/Counter';

// 2. Component Tests - React Testing Library
describe('Counter Component', () => {

  test('renders with default count 0', () => {
    render(<Counter />);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 0');
  });

  test('renders with custom initialCount', () => {
    render(<Counter initialCount={5} />);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 5');
  });

  test('increments count on button click', () => {
    render(<Counter />);
    fireEvent.click(screen.getByText('Increment'));
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 1');
  });

  test('decrements count on button click', () => {
    render(<Counter initialCount={3} />);
    fireEvent.click(screen.getByText('Decrement'));
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 2');
  });

  test('resets count to 0', () => {
    render(<Counter initialCount={10} />);
    fireEvent.click(screen.getByText('Reset'));
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 0');
  });

  test('renders all three buttons', () => {
    render(<Counter />);
    expect(screen.getByText('Increment')).toBeInTheDocument();
    expect(screen.getByText('Decrement')).toBeInTheDocument();
    expect(screen.getByText('Reset')).toBeInTheDocument();
  });
});