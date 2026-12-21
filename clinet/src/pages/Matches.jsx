import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  fetchActivityStats,
  fetchMatches,
  removeMatchApi,
} from '../api/discoveryService';
import { useUnread } from '../context/unreadContext';

function Matches() {
  const hasToken = Boolean(localStorage.getItem('token'));
  const { unreadByMatch } = useUnread();
  const [matches, setMatches] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(hasToken);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!hasToken) return;
    let active = true;

    Promise.all([fetchMatches(), fetchActivityStats()])
      .then(([matchList, activityStats]) => {
        if (!active) return;
        setMatches(matchList);
        setStats(activityStats);
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || 'Unable to load matches.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [hasToken]);

  const handleUnmatch = async (matchId) => {
    try {
      await removeMatchApi(matchId);
      setMatches((prev) => prev.filter((m) => m.matchId !== matchId));
      setStats((prev) =>
        prev ? { ...prev, totalMatches: Math.max(0, prev.totalMatches - 1) } : prev
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove match.');
    }
  };

  if (!hasToken) {
    return (
      <main className="max-w-md mx-auto mt-16 px-4 text-center">
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">Sign in to View Matches</h1>
          <p className="text-sm text-gray-500 mt-2">
            Login to check mutual matches and swipe activity stats.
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

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Your Matches</h1>
          <p className="text-sm text-gray-500">
            Mutual connections saved in MongoDB.
          </p>
        </div>
        <Link
          to="/discover"
          className="px-4 py-2 rounded-lg bg-purple-700 text-white text-sm font-semibold hover:bg-purple-800 transition self-start"
        >
          Back to Discover
        </Link>
      </div>

      {stats && (
        <section className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-xs">
            <p className="text-2xl font-bold text-purple-700">{stats.totalLikes}</p>
            <p className="text-xs text-gray-500 mt-1">Likes Sent</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-xs">
            <p className="text-2xl font-bold text-gray-700">{stats.totalDislikes}</p>
            <p className="text-xs text-gray-500 mt-1">Passes</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-xs">
            <p className="text-2xl font-bold text-green-600">{stats.totalMatches}</p>
            <p className="text-xs text-gray-500 mt-1">Mutual Matches</p>
          </div>
        </section>
      )}

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-gray-500">Loading matches...</p>
      ) : matches.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center">
          <p className="text-gray-700 font-semibold">No mutual matches yet.</p>
          <p className="text-sm text-gray-500 mt-1">
            Keep liking profiles in Discover to create matches!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {matches.map((m) => {
            const partner = m.user || m.partner;
            return (
            <div
              key={m.matchId}
              className="flex items-center justify-between gap-4 p-4 bg-white border border-gray-200 rounded-xl shadow-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center overflow-hidden shrink-0">
                  {partner?.avatarUrl ? (
                    <img
                      src={partner.avatarUrl}
                      alt={partner.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    partner?.name?.[0]?.toUpperCase() || 'U'
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 truncate">
                    {partner?.name || 'User'}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {partner?.bio || 'Mutual match'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to={`/chat/${m.matchId}`}
                  state={{ partner }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-700 text-white hover:bg-purple-800 transition inline-flex items-center gap-1.5"
                >
                  <span>Chat</span>
                  {(unreadByMatch[m.matchId] || 0) > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-red-500 text-white leading-none">
                      {unreadByMatch[m.matchId]}
                    </span>
                  )}
                </Link>
                <button
                  type="button"
                  onClick={() => handleUnmatch(m.matchId)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-700 hover:bg-red-100 transition cursor-pointer"
                >
                  Unmatch
                </button>
              </div>
            </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default Matches;
