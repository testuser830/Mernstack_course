import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const DEFAULT_FILTERS = {
  q: '',
  city: '',
  gender: '',
  minAge: '',
  maxAge: '',
  interests: '',
  sortBy: 'newest',
};

function SearchUsers() {
  const hasToken = Boolean(localStorage.getItem('token'));
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(hasToken);
  const [statusMsg, setStatusMsg] = useState('');
  const [error, setError] = useState(null);

  const runSearch = async (activeFilters, targetPage = 1) => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await api.get('/users/search', {
        params: { ...activeFilters, page: targetPage, limit: 6 },
      });
      setResults(data.users || []);
      setPage(data.page || 1);
      setTotalPages(data.totalPages || 1);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to search users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!hasToken) return;
    let active = true;

    api
      .get('/users/preferences')
      .then(({ data }) => {
        const prefs = data.preferences || {};
        const initial = {
          ...DEFAULT_FILTERS,
          city: prefs.city || '',
          gender: prefs.gender || '',
          minAge: prefs.minAge ? String(prefs.minAge) : '',
          maxAge: prefs.maxAge ? String(prefs.maxAge) : '',
          interests: Array.isArray(prefs.interests) ? prefs.interests.join(', ') : '',
        };
        if (active) setFilters(initial);
        return api.get('/users/search', { params: { ...initial, page: 1, limit: 6 } });
      })
      .then(({ data }) => {
        if (!active) return;
        setResults(data.users || []);
        setPage(data.page || 1);
        setTotalPages(data.totalPages || 1);
        setTotal(data.total || 0);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Unable to search profiles.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [hasToken]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setStatusMsg('');
    runSearch(filters, 1);
  };

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setStatusMsg('');
    runSearch(DEFAULT_FILTERS, 1);
  };

  const handleSavePrefs = async () => {
    try {
      await api.put('/users/preferences', filters);
      setStatusMsg('Search preferences saved!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save preferences.');
    }
  };

  if (!hasToken) {
    return (
      <main className="max-w-md mx-auto mt-16 px-4 text-center">
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">Sign in to Search</h1>
          <Link
            to="/login"
            className="inline-block mt-4 px-5 py-2.5 rounded-lg bg-purple-700 text-white text-sm font-semibold"
          >
            Go to Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Search &amp; Filter Profiles</h1>
          <p className="text-sm text-gray-500">
            Filter users dynamically using MongoDB queries, sorting, and pagination.
          </p>
        </div>
        <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-3 py-1.5 rounded-full self-start">
          {total} profile{total === 1 ? '' : 's'} matched
        </span>
      </div>

      <form
        onSubmit={handleSearchSubmit}
        className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <input
          name="q"
          value={filters.q}
          onChange={handleChange}
          placeholder="Search name, city, bio..."
          className="px-3.5 py-2 border border-gray-300 rounded-lg text-sm"
        />
        <input
          name="city"
          value={filters.city}
          onChange={handleChange}
          placeholder="City (e.g. Delhi)"
          className="px-3.5 py-2 border border-gray-300 rounded-lg text-sm"
        />
        <select
          name="gender"
          value={filters.gender}
          onChange={handleChange}
          className="px-3.5 py-2 border border-gray-300 rounded-lg text-sm bg-white"
        >
          <option value="">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <select
          name="sortBy"
          value={filters.sortBy}
          onChange={handleChange}
          className="px-3.5 py-2 border border-gray-300 rounded-lg text-sm bg-white"
        >
          <option value="newest">Newest First</option>
          <option value="ageAsc">Age: Low to High</option>
          <option value="ageDesc">Age: High to Low</option>
        </select>

        <input
          name="minAge"
          type="number"
          min="13"
          max="100"
          value={filters.minAge}
          onChange={handleChange}
          placeholder="Min Age"
          className="px-3.5 py-2 border border-gray-300 rounded-lg text-sm"
        />
        <input
          name="maxAge"
          type="number"
          min="13"
          max="100"
          value={filters.maxAge}
          onChange={handleChange}
          placeholder="Max Age"
          className="px-3.5 py-2 border border-gray-300 rounded-lg text-sm"
        />
        <input
          name="interests"
          value={filters.interests}
          onChange={handleChange}
          placeholder="Interests (React, Music)"
          className="px-3.5 py-2 border border-gray-300 rounded-lg text-sm lg:col-span-2"
        />

        <div className="sm:col-span-2 lg:col-span-4 flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-purple-700 text-white text-sm font-semibold hover:bg-purple-800 transition cursor-pointer"
          >
            Apply Filters
          </button>
          <button
            type="button"
            onClick={handleSavePrefs}
            className="px-4 py-2 rounded-lg bg-purple-50 text-purple-700 border border-purple-200 text-sm font-semibold hover:bg-purple-100 transition cursor-pointer"
          >
            Save Preferences
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition cursor-pointer"
          >
            Reset
          </button>
          {statusMsg && (
            <span className="text-xs font-semibold text-green-700">{statusMsg}</span>
          )}
        </div>
      </form>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-gray-500">Searching profiles...</p>
      ) : results.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center">
          <p className="font-semibold text-gray-700">No matching users found.</p>
          <p className="text-xs text-gray-500 mt-1">Try broadening or resetting filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((u) => (
            <article
              key={u._id}
              className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center overflow-hidden shrink-0">
                    {u.avatarUrl ? (
                      <img
                        src={u.avatarUrl}
                        alt={u.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      u.name?.[0]?.toUpperCase() || 'U'
                    )}
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-900">
                      {u.name}
                      {u.age ? `, ${u.age}` : ''}
                    </h2>
                    <p className="text-xs text-gray-500">
                      {[u.gender, u.city].filter(Boolean).join(' • ') || 'MERN Member'}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-3 line-clamp-2">
                  {u.bio || 'No bio added yet.'}
                </p>
              </div>

              {u.interests?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {u.interests.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => runSearch(filters, page - 1)}
            className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium disabled:opacity-40 cursor-pointer"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600 font-medium">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => runSearch(filters, page + 1)}
            className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium disabled:opacity-40 cursor-pointer"
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}

export default SearchUsers;
