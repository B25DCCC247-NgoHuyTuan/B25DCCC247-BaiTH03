import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface LocationState {
  from?: string;
}

export default function LoginPage() {
  const { user, login } = useAuth();
  const location = useLocation();
  const from = (location.state as LocationState | null)?.from ?? '/';
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Đã đăng nhập (hoặc vừa đăng nhập xong) -> quay lại trang trước đó
  if (user) return <Navigate to={from} replace />;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!login(username, password)) {
      setError('Tên đăng nhập không được trống và mật khẩu phải là "123456".');
    }
  };

  return (
    <section className="form-card">
      <h1>Đăng nhập</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Tên đăng nhập
          <input
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
          />
        </label>
        <label>
          Mật khẩu
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </label>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="btn">
          Đăng nhập
        </button>
      </form>
      <p className="hint">Gợi ý: mật khẩu giả lập là 123456</p>
    </section>
  );
}
