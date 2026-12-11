import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Button from '../components/Button';
import Input from '../components/Input';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Please fill all fields.');
      setMessage('');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');
    try {
      const { data } = await api.post('/users/register', { name, email, password });
      setMessage(`Account created for ${data.user.name}! Redirecting to login...`);
      setTimeout(() => navigate('/login'), 800);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not reach backend server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-md mx-auto mt-14 px-4">
      <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Create account</h1>
        <form onSubmit={handleSignup}>
          <Input
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aarav Sharma"
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="aarav@example.com"
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min 6 characters"
          />
          <Button type="submit" label={loading ? 'Creating...' : 'Sign Up'} disabled={loading} />
        </form>
        {error && <p className="mt-3 text-sm text-red-600 font-medium">{error}</p>}
        {message && <p className="mt-3 text-sm text-purple-700 font-medium">{message}</p>}
        <p className="mt-5 text-sm text-gray-500 text-center">
          Already registered?{' '}
          <Link to="/login" className="text-purple-700 font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}

export default Signup;
