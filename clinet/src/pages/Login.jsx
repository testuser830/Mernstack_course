import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setStatus('Please enter email and password.');
      return;
    }

    setLoading(true);
    setStatus('');
    try {
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus(data.message || 'Login failed');
        return;
      }
      localStorage.setItem('token', data.token);
      setStatus(`Logged in as ${data.user.email}! Opening profile...`);
      setTimeout(() => navigate('/profile'), 500);
    } catch {
      setStatus('Could not reach backend server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-md mx-auto mt-14 px-4">
      <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Sign in</h1>
        <form onSubmit={handleSubmit}>
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="******"
          />
          <Button type="submit" label={loading ? 'Signing in...' : 'Sign In'} disabled={loading} />
        </form>
        {status && <p className="mt-3 text-sm text-purple-700 font-medium">{status}</p>}
        <p className="mt-5 text-sm text-gray-500 text-center">
          New here?{' '}
          <Link to="/signup" className="text-purple-700 font-semibold hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
