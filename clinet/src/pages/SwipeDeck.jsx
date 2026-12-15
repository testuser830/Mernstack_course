import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  fetchDiscoveryFeed,
  sendSwipeAction,
  undoSwipeAction,
} from '../api/discoveryService';
import MatchModal from '../components/MatchModal';
import SwipeCard from '../components/SwipeCard';

function SwipeDeck() {
  const hasToken = Boolean(localStorage.getItem('token'));
  const [cards, setCards] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(hasToken);
  const [error, setError] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [matchedUser, setMatchedUser] = useState(null);

  const loadProfiles = async () => {
    try {
      setLoading(true);
      setError(null);
      const profiles = await fetchDiscoveryFeed();
      setCards(profiles);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load profiles.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!hasToken) return;
    let active = true;

    fetchDiscoveryFeed()
      .then((profiles) => {
        if (active) setCards(profiles);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Unable to load profiles.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [hasToken]);

  const handleSwipe = async (targetUserId, direction) => {
    const swipedCard = cards[cards.length - 1];
    if (!swipedCard) return;

    setHistory((prev) => [...prev, { card: swipedCard, direction }]);
    setCards((prev) => prev.filter((c) => c._id !== targetUserId));
    setFeedback(
      direction === 'right' ? `Liked ${swipedCard.name}` : `Passed ${swipedCard.name}`
    );

    try {
      const res = await sendSwipeAction(targetUserId, direction);
      if (res.isMatch && res.matchedUser) {
        setMatchedUser(res.matchedUser);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to record swipe.');
    }
  };

  const handleUndo = async () => {
    if (!history.length) return;
    const last = history[history.length - 1];

    setHistory((prev) => prev.slice(0, -1));
    setCards((prev) => [...prev, last.card]);
    setFeedback(`Undid swipe on ${last.card.name}`);

    try {
      await undoSwipeAction(last.card._id);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to undo swipe.');
    }
  };

  if (!hasToken) {
    return (
      <main className="max-w-md mx-auto mt-16 px-4 text-center">
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">Sign in to Discover</h1>
          <p className="text-sm text-gray-500 mt-2">
            Login first to fetch live profiles with Axios and JWT.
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

  if (loading) {
    return (
      <div className="flex flex-col items-center mt-24">
        <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
        <p className="mt-3 text-sm text-gray-600 font-medium">Loading profiles from server...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-16 p-6 bg-red-50 border border-red-200 rounded-2xl text-center">
        <p className="text-red-700 font-semibold text-sm">{error}</p>
        <button
          type="button"
          onClick={loadProfiles}
          className="mt-4 px-5 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 transition cursor-pointer"
        >
          Try Again
        </button>
      </div>
    );
  }

  const topCard = cards[cards.length - 1];

  return (
    <main className="flex flex-col items-center my-8 px-4">
      <div className="relative w-80 h-[440px]">
        {cards.length ? (
          cards.map((user) => (
            <SwipeCard key={user._id} user={user} onSwipe={handleSwipe} />
          ))
        ) : (
          <div className="h-full flex flex-col items-center justify-center bg-white border border-gray-200 rounded-2xl p-6 text-center shadow-sm">
            <p className="text-gray-700 font-semibold">All profiles viewed!</p>
            <p className="text-xs text-gray-500 mt-1">
              Click Refresh to re-fetch live profiles from MongoDB.
            </p>
            <button
              type="button"
              onClick={loadProfiles}
              className="mt-4 px-5 py-2 bg-purple-700 text-white text-sm font-semibold rounded-lg hover:bg-purple-800 transition cursor-pointer"
            >
              Refresh
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 mt-6">
        <button
          type="button"
          onClick={() => topCard && handleSwipe(topCard._id, 'left')}
          disabled={!topCard}
          className="px-6 py-2.5 bg-red-50 border border-red-200 text-red-700 rounded-full font-bold hover:bg-red-100 transition cursor-pointer disabled:opacity-40"
        >
          Pass
        </button>
        <button
          type="button"
          onClick={handleUndo}
          disabled={!history.length}
          className="px-5 py-2.5 bg-gray-100 border border-gray-200 text-gray-700 rounded-full font-semibold hover:bg-gray-200 transition cursor-pointer disabled:opacity-40"
        >
          Undo
        </button>
        <button
          type="button"
          onClick={() => topCard && handleSwipe(topCard._id, 'right')}
          disabled={!topCard}
          className="px-6 py-2.5 bg-green-50 border border-green-200 text-green-700 rounded-full font-bold hover:bg-green-100 transition cursor-pointer disabled:opacity-40"
        >
          Like
        </button>
      </div>

      {feedback && <p className="mt-4 text-xs font-medium text-purple-700">{feedback}</p>}
      <MatchModal matchedUser={matchedUser} onClose={() => setMatchedUser(null)} />
    </main>
  );
}

export default SwipeDeck;
