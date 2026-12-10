import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setStatus('Please enter email and password.');
      return;
    }
    setStatus(`Logged in as ${email}`);
    setTimeout(() => navigate('/'), 700);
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
          <Button type="submit" label="Sign In" />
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
