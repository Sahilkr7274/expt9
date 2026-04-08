import { useState } from 'react';

export default function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.includes('@')) return setError('Invalid email');
    if (password.length < 6) return setError('Password too short');
    onLogin?.({ email, password });
  };

  return (
    <form onSubmit={handleSubmit} aria-label="login-form">
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        aria-label="email"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        aria-label="password"
      />
      {error && <p role="alert" data-testid="error-msg">{error}</p>}
      <button type="submit">Login</button>
    </form>
  );
}