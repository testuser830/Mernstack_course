import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Button from '../components/Button';
import Input from '../components/Input';

function Profile() {
  const [form, setForm] = useState({
    name: '',
    bio: '',
    age: '',
    gender: '',
    interests: '',
    phone: '',
    showEmail: false,
    showPhone: false,
  });
  const [email, setEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [preview, setPreview] = useState('');
  const hasToken = Boolean(localStorage.getItem('token'));
  const [loading, setLoading] = useState(hasToken);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await api.get('/users/profile');
      const { user } = data;
      setEmail(user.email || '');
      setAvatarUrl(user.avatarUrl || '');
      setForm({
        name: user.name || '',
        bio: user.bio || '',
        age: user.age ? String(user.age) : '',
        gender: user.gender || '',
        interests: (user.interests || []).join(', '),
        phone: user.phone || '',
        showEmail: Boolean(user.showEmail),
        showPhone: Boolean(user.showPhone),
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load profile.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!hasToken) return;
    let active = true;

    api
      .get('/users/profile')
      .then(({ data }) => {
        if (!active) return;
        const { user } = data;
        setEmail(user.email || '');
        setAvatarUrl(user.avatarUrl || '');
        setForm({
          name: user.name || '',
          bio: user.bio || '',
          age: user.age ? String(user.age) : '',
          gender: user.gender || '',
          interests: (user.interests || []).join(', '),
          phone: user.phone || '',
          showEmail: Boolean(user.showEmail),
          showPhone: Boolean(user.showPhone),
        });
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Unable to load profile.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [hasToken]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    setError('');

    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      if (photoFile) data.append('avatar', photoFile);

      const { data: resData } = await api.put('/users/profile', data);
      setAvatarUrl(resData.user.avatarUrl || avatarUrl);
      setMsg('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center mt-24">
        <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
        <p className="mt-3 text-sm text-gray-600 font-medium">Loading profile...</p>
      </div>
    );
  }

  if (!hasToken) {
    return (
      <main className="max-w-md mx-auto mt-16 px-4 text-center">
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">Sign in required</h1>
          <p className="text-sm text-gray-500 mt-2">
            Login first to view and customize your profile.
          </p>
          <Link
            to="/login"
            className="inline-block mt-5 px-5 py-2.5 rounded-lg bg-purple-700 text-white text-sm font-semibold hover:bg-purple-800 transition"
          >
            Go to Login
          </Link>
        </div>
      </main>
    );
  }

  if (error && !email) {
    return (
      <div className="max-w-md mx-auto mt-16 p-6 bg-red-50 border border-red-200 rounded-2xl text-center">
        <p className="text-red-700 font-semibold text-sm">{error}</p>
        <button
          type="button"
          onClick={loadProfile}
          className="mt-4 px-5 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 transition cursor-pointer"
        >
          Try Again
        </button>
      </div>
    );
  }

  const tags = form.interests
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <main className="max-w-xl mx-auto my-10 px-4">
      <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
            <p className="text-xs text-gray-500">{email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="px-3.5 py-1.5 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
          >
            Logout
          </button>
        </div>

        <form onSubmit={handleSave}>
          <div className="flex flex-col items-center mb-6">
            {preview || avatarUrl ? (
              <img
                src={preview || avatarUrl}
                alt="Avatar"
                className="w-24 h-24 rounded-full object-cover border-2 border-purple-200"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-purple-100 text-purple-700 font-bold text-2xl flex items-center justify-center">
                {(form.name || 'U').charAt(0).toUpperCase()}
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="mt-3 text-xs text-gray-600"
            />
          </div>

          <Input
            label="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
          />

          <div className="mb-4 text-left">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Bio</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Tell others about yourself..."
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Age"
              type="number"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              placeholder="23"
            />
            <div className="mb-4 text-left">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Gender</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <Input
            label="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98765 43210"
          />

          <Input
            label="Interests (comma separated)"
            value={form.interests}
            onChange={(e) => setForm({ ...form, interests: e.target.value })}
            placeholder="React, Node.js, MongoDB"
          />

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="space-y-2 mb-5 text-sm text-gray-700">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.showEmail}
                onChange={(e) => setForm({ ...form, showEmail: e.target.checked })}
              />
              Show Email on Public Profile
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.showPhone}
                onChange={(e) => setForm({ ...form, showPhone: e.target.checked })}
              />
              Show Phone on Public Profile
            </label>
          </div>

          <Button type="submit" label={saving ? 'Saving...' : 'Save Profile'} disabled={saving} />
        </form>

        {error && <p className="mt-3 text-sm text-red-600 font-medium">{error}</p>}
        {msg && <p className="mt-3 text-sm text-green-700 font-medium">{msg}</p>}
      </div>
    </main>
  );
}

export default Profile;
