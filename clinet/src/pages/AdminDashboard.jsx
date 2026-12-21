import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

function getTokenRole() {
  try {
    const token = localStorage.getItem('token');
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.role || 'user';
  } catch {
    return null;
  }
}

function AdminDashboard() {
  const [role, setRole] = useState(() => getTokenRole());
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(() => getTokenRole() === 'admin');
  const [error, setError] = useState(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [statsRes, usersRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
      ]);
      setStats(statsRes.data.stats);
      setUsers(usersRes.data.users || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Admin access denied.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (role !== 'admin') return;
    let active = true;

    Promise.all([api.get('/admin/stats'), api.get('/admin/users')])
      .then(([statsRes, usersRes]) => {
        if (!active) return;
        setStats(statsRes.data.stats);
        setUsers(usersRes.data.users || []);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Admin access denied.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [role]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      const { data } = await api.post('/users/login', { email, password });
      if (data.user?.role !== 'admin') {
        setError('This account does not have admin privileges.');
        return;
      }
      localStorage.setItem('token', data.token);
      window.dispatchEvent(new Event('auth-changed'));
      setRole('admin');
      await fetchAdminData();
    } catch (err) {
      setError(err.response?.data?.message || 'Admin login failed.');
    }
  };

  const handleToggleBlock = async (userId) => {
    try {
      const { data } = await api.patch(`/admin/users/${userId}/block`);
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, isBlocked: data.user.isBlocked } : u))
      );
      setStats((prev) => {
        if (!prev) return prev;
        const delta = data.user.isBlocked ? 1 : -1;
        return { ...prev, blockedUsers: Math.max(0, prev.blockedUsers + delta) };
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update user status.');
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await api.delete(`/admin/users/${userId}`);
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      setStats((prev) =>
        prev ? { ...prev, totalUsers: Math.max(0, prev.totalUsers - 1) } : prev
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete user.');
    }
  };

  if (role !== 'admin') {
    return (
      <main className="max-w-md mx-auto mt-12 px-4">
        <div className="bg-white border border-gray-200 rounded-2xl p-7 shadow-sm">
          <h1 className="text-xl font-bold text-gray-900">Admin Portal Login</h1>
          <p className="text-xs text-gray-500 mt-1">
            Only accounts with <code className="text-purple-700">role: &apos;admin&apos;</code>{' '}
            can access dashboard analytics and moderation controls.
          </p>

          {error && (
            <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="mt-5 space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Admin Email (e.g. admin@mernapp.com)"
              required
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-purple-700 text-white font-semibold text-sm hover:bg-purple-800 transition cursor-pointer"
            >
              Sign in as Admin
            </button>
          </form>

          <Link
            to="/"
            className="block text-center text-xs text-gray-500 hover:text-purple-700 mt-4"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Control Dashboard</h1>
          <p className="text-sm text-gray-500">
            Role-based analytics overview and user account moderation.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchAdminData}
          className="px-4 py-2 rounded-lg bg-purple-50 text-purple-700 border border-purple-200 text-sm font-semibold hover:bg-purple-100 transition cursor-pointer self-start"
        >
          Refresh Stats
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}

      {stats && (
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs">
            <p className="text-xs text-gray-500 font-medium">Total Users</p>
            <p className="text-2xl font-extrabold text-gray-900 mt-1">{stats.totalUsers}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs">
            <p className="text-xs text-gray-500 font-medium">Mutual Matches</p>
            <p className="text-2xl font-extrabold text-purple-700 mt-1">{stats.totalMatches}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs">
            <p className="text-xs text-gray-500 font-medium">Chat Messages</p>
            <p className="text-2xl font-extrabold text-green-600 mt-1">{stats.totalMessages}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs">
            <p className="text-xs text-gray-500 font-medium">Blocked Accounts</p>
            <p className="text-2xl font-extrabold text-red-600 mt-1">{stats.blockedUsers}</p>
          </div>
        </section>
      )}

      <section className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200">
          <h2 className="font-bold text-gray-900">User Management</h2>
        </div>

        {loading ? (
          <p className="p-6 text-sm text-gray-500">Loading users...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Role</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-gray-50/70">
                    <td className="px-5 py-3 font-medium text-gray-900">{u.name}</td>
                    <td className="px-5 py-3 text-gray-600">{u.email}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                          u.role === 'admin'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                          u.isBlocked
                            ? 'bg-red-100 text-red-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {u.isBlocked ? 'Blocked' : 'Active'}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right space-x-2">
                      {u.role !== 'admin' && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleToggleBlock(u._id)}
                            className="px-3 py-1 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 hover:bg-amber-100 cursor-pointer"
                          >
                            {u.isBlocked ? 'Unblock' : 'Block'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteUser(u._id)}
                            className="px-3 py-1 rounded-lg text-xs font-semibold bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminDashboard;
