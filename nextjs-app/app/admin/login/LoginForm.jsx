'use client';

import { useState } from 'react';

export default function LoginForm({ nextPath }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || 'Invalid email or password');
        return;
      }
      window.location.assign(nextPath || '/admin');
    } catch {
      setError('Invalid email or password');
    } finally {
      setPassword('');
      setLoading(false);
    }
  }

  return (
    <form className="admin-form" onSubmit={submit}>
      {error ? <p className="admin-message admin-error" role="alert">{error}</p> : null}
      <div className="admin-form-grid">
        <label className="admin-field">Email
          <input type="email" name="email" autoComplete="username" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label className="admin-field">Password
          <input type={showPassword ? 'text' : 'password'} name="password" autoComplete="current-password" maxLength={200} value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
      </div>
      <div className="admin-toolbar">
        <button type="button" className="admin-button admin-button-secondary" onClick={() => setShowPassword((shown) => !shown)}>{showPassword ? 'Hide' : 'Show'} password</button>
        <button type="submit" className="admin-button" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
      </div>
    </form>
  );
}
