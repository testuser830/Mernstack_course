import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SwipeCard from '../components/SwipeCard';

function SwipeDeck() {
  const hasToken = Boolean(localStorage.getItem('token'));
  const [cards, setCards] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(hasToken);
  const [feedback, setFeedback] = useState('');

  const fetchCards = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/users/feed', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setCards(data.profiles || []);
      } else {
        setFeedback(data.message || 'Could not load feed');
      }
    } catch {
      setFeedback('Could not connect to backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    fetch('http://localhost:5000/api/users/feed', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setCards(data.profiles || []);
        else setFeedback(data.message || 'Could not load feed');
      })
      .catch(() => setFeedback('Could not connect to backend server.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSwipe = async (targetUserId, direction) => {
    const swipedCard = cards[cards.length - 1];
    if (!swipedCard) return;

    setHistory((prev) => [...prev, { card: swipedCard, direction }]);
    setCards((prev) => prev.slice(0, -1));
    setFeedback(
      direction === 'right' ? `Liked ${swipedCard.name}` : `Passed ${swipedCard.name}`
    );

    try {
      await fetch('http://localhost:5000/api/swipes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ targetUserId, direction }),
      });
    } catch {
      setFeedback('Could not save swipe to server.');
    }
  };

  const handleUndo = async () => {
    if (!history.length) return;
    const last = history[history.length - 1];

    setHistory((prev) => prev.slice(0, -1));
    setCards((prev) => [...prev, last.card]);
    setFeedback(`Undid swipe on ${last.card.name}`);

    try {
      await fetch('http://localhost:5000/api/swipes/undo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ targetUserId: last.card._id }),
      });
    } catch {
      setFeedback('Could not undo swipe on server.');
    }
  };

  if (!hasToken) {
    return (
      <main className="max-w-md mx-auto mt-16 px-4 text-center">
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">Sign in to Discover</h1>
          <p className="text-sm text-gray-500 mt-2">
            Login first to swipe through profiles in your discovery deck.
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

  const topCard = cards[cards.length - 1];

  return (
    <main className="flex flex-col items-center my-8 px-4">
      <div className="relative w-80 h-[440px]">
        {loading ? (
          <div className="h-full flex items-center justify-center bg-white rounded-2xl border border-gray-200 shadow-sm text-gray-500 text-sm">
            Loading discovery deck...
          </div>
        ) : cards.length ? (
          cards.map((user) => (
            <SwipeCard key={user._id} user={user} onSwipe={handleSwipe} />
          ))
        ) : (
          <div className="h-full flex flex-col items-center justify-center bg-white border border-gray-200 rounded-2xl p-6 text-center shadow-sm">
            <p className="text-gray-700 font-semibold">No more profiles right now.</p>
            <p className="text-xs text-gray-500 mt-1">
              Click Refresh to check for newly registered profiles.
            </p>
            <button
              type="button"
              onClick={fetchCards}
              className="mt-4 px-5 py-2 bg-purple-700 text-white text-sm font-semibold rounded-lg hover:bg-purple-800 transition cursor-pointer"
            >
              Refresh Cards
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
    </main>
  );
}

export default SwipeDeck;
