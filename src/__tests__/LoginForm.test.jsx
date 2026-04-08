import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from '../components/LoginForm';

const clickLogin = () => fireEvent.click(screen.getByRole('button', { name: 'Login' }));

describe('LoginForm Integration Tests', () => {

  test('renders email and password inputs', () => {
    render(<LoginForm />);
    expect(screen.getByLabelText('email')).toBeInTheDocument();
    expect(screen.getByLabelText('password')).toBeInTheDocument();
  });

  test('shows error for invalid email', async () => {
    render(<LoginForm />);
    await userEvent.type(screen.getByLabelText('email'), 'invalidemail');
    await userEvent.type(screen.getByLabelText('password'), 'password123');
    clickLogin();
    expect(screen.getByTestId('error-msg')).toHaveTextContent('Invalid email');
  });

  test('shows error for short password', async () => {
    render(<LoginForm />);
    await userEvent.type(screen.getByLabelText('email'), 'test@test.com');
    await userEvent.type(screen.getByLabelText('password'), '123');
    clickLogin();
    expect(screen.getByTestId('error-msg')).toHaveTextContent('Password too short');
  });

  test('calls onLogin with correct data on valid submit', async () => {
    const mockLogin = jest.fn();
    render(<LoginForm onLogin={mockLogin} />);
    await userEvent.type(screen.getByLabelText('email'), 'test@test.com');
    await userEvent.type(screen.getByLabelText('password'), 'password123');
    clickLogin();
    expect(mockLogin).toHaveBeenCalledWith({ email: 'test@test.com', password: 'password123' });
  });

  test('does not show error on initial render', () => {
    render(<LoginForm />);
    expect(screen.queryByTestId('error-msg')).not.toBeInTheDocument();
  });
});