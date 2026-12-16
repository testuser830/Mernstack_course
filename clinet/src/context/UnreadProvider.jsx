import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { io } from 'socket.io-client';
import api from '../api/axios';
import { UnreadContext } from './unreadContext';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

function getCurrentUserId() {
  try {
    const token = localStorage.getItem('token');
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.id || null;
  } catch {
    return null;
  }
}

export function UnreadProvider({ children }) {
  const token = localStorage.getItem('token');
  const myId = getCurrentUserId();

  const [unreadByMatch, setUnreadByMatch] = useState({});
  const [toastAlert, setToastAlert] = useState(null);

  useEffect(() => {
    if (!token || !myId) return;
    let active = true;

    api
      .get('/messages/unread/counts')
      .then(({ data }) => {
        if (active) setUnreadByMatch(data.unreadByMatch || {});
      })
      .catch(() => {});

    const socket = io(SOCKET_URL, { auth: { token } });

    const joinUser = () => {
      socket.emit('joinUserRoom', myId);
    };
    socket.on('connect', joinUser);
    if (socket.connected) joinUser();

    let toastTimer = null;

    socket.on('newMessageAlert', (payload) => {
      if (!payload || payload.senderId === myId) return;

      const isCurrentlyInRoom =
        window.location.pathname === `/chat/${payload.matchId}`;

      if (!isCurrentlyInRoom) {
        setUnreadByMatch((prev) => ({
          ...prev,
          [payload.matchId]: (prev[payload.matchId] || 0) + 1,
        }));

        setToastAlert({
          matchId: payload.matchId,
          senderName: payload.senderName || 'New Message',
          text: payload.text,
        });
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => setToastAlert(null), 4000);
      }
    });

    return () => {
      active = false;
      clearTimeout(toastTimer);
      socket.disconnect();
    };
  }, [token, myId]);

  const markMatchRead = useCallback(async (matchId) => {
    if (!matchId) return;
    setUnreadByMatch((prev) => {
      if (!prev[matchId]) return prev;
      const next = { ...prev };
      delete next[matchId];
      return next;
    });
    try {
      await api.patch(`/messages/${matchId}/read`);
    } catch {
      // Ignore transient mark-read failure
    }
  }, []);

  const totalUnread = useMemo(
    () => Object.values(unreadByMatch).reduce((sum, count) => sum + count, 0),
    [unreadByMatch]
  );

  const value = useMemo(
    () => ({ totalUnread, unreadByMatch, markMatchRead }),
    [totalUnread, unreadByMatch, markMatchRead]
  );

  return (
    <UnreadContext.Provider value={value}>
      {children}

      {toastAlert && (
        <div className="fixed top-20 right-4 z-50 max-w-xs w-full bg-white border border-purple-200 shadow-xl rounded-2xl p-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold text-purple-700">
              {toastAlert.senderName}
            </p>
            <p className="text-sm text-gray-800 truncate mt-0.5">{toastAlert.text}</p>
            <Link
              to={`/chat/${toastAlert.matchId}`}
              onClick={() => setToastAlert(null)}
              className="inline-block mt-2 text-xs font-semibold text-purple-700 hover:underline"
            >
              Open Chat →
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setToastAlert(null)}
            className="text-xs text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}
    </UnreadContext.Provider>
  );
}
