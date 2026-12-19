import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { toast } from 'react-toastify';
import api from '../api/axios';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

function getCurrentUserId(token) {
  try {
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.id || null;
  } catch {
    return null;
  }
}

function NotificationBell() {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const myId = getCurrentUserId(token);

  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);
  const [prefs, setPrefs] = useState({
    emailMatches: true,
    toastMessages: true,
    pushAlerts: false,
  });

  const prefsRef = useRef(prefs);
  useEffect(() => {
    prefsRef.current = prefs;
  }, [prefs]);

  useEffect(() => {
    const syncAuth = () => setToken(localStorage.getItem('token'));
    window.addEventListener('auth-changed', syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener('auth-changed', syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  useEffect(() => {
    if (!token || !myId) return;
    let active = true;

    api
      .get('/notifications')
      .then(({ data }) => {
        if (!active) return;
        setItems(data.notifications || []);
        setUnread(data.unreadCount || 0);
        if (data.notificationPrefs) setPrefs(data.notificationPrefs);
      })
      .catch(() => {});

    const socket = io(SOCKET_URL, { auth: { token } });

    const joinUser = () => socket.emit('joinUserRoom', myId);
    socket.on('connect', joinUser);
    if (socket.connected) joinUser();

    socket.on('newNotification', ({ userId, notification }) => {
      if (userId !== myId || !notification) return;
      setItems((prev) => [notification, ...prev]);
      setUnread((prev) => prev + 1);
      toast.info(notification.text);
    });

    socket.on('newMessageAlert', (payload) => {
      if (!payload || payload.senderId === myId) return;
      const inSameRoom = window.location.pathname === `/chat/${payload.matchId}`;
      if (!inSameRoom && prefsRef.current.toastMessages) {
        toast.info(`${payload.senderName || 'New message'}: ${payload.text || ''}`);
      }
    });

    return () => {
      active = false;
      socket.disconnect();
    };
  }, [token, myId]);

  const handleMarkAllRead = async () => {
    try {
      await api.patch('/notifications/read-all');
      setUnread(0);
      setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch {
      toast.error('Could not mark notifications read');
    }
  };

  const handleTogglePref = async (key) => {
    const nextPrefs = { ...prefs, [key]: !prefs[key] };
    setPrefs(nextPrefs);

    if (
      key === 'pushAlerts' &&
      nextPrefs.pushAlerts &&
      'Notification' in window &&
      window.Notification.permission === 'default'
    ) {
      await window.Notification.requestPermission();
    }

    try {
      await api.put('/users/notifications', nextPrefs);
      toast.success('Notification preferences updated');
    } catch {
      toast.error('Failed to save notification settings');
    }
  };

  if (!token) return null;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Notifications"
        className="relative p-2 rounded-lg text-gray-600 hover:bg-purple-50 hover:text-purple-700 transition cursor-pointer"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-purple-50/50">
            <span className="text-sm font-bold text-gray-900">Notifications</span>
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="text-xs font-semibold text-purple-700 hover:underline cursor-pointer"
            >
              Mark all read
            </button>
          </div>

          <div className="max-h-56 overflow-y-auto divide-y divide-gray-100">
            {items.length === 0 ? (
              <p className="p-4 text-xs text-gray-500 text-center">No notifications yet.</p>
            ) : (
              items.map((n) => (
                <div
                  key={n._id}
                  className={`px-4 py-2.5 text-xs ${
                    n.isRead ? 'bg-white text-gray-600' : 'bg-purple-50/40 text-gray-900 font-medium'
                  }`}
                >
                  <p>{n.text}</p>
                </div>
              ))
            )}
          </div>

          <div className="px-4 py-3 border-t border-gray-100 bg-gray-50 space-y-2 text-xs">
            <p className="font-semibold text-gray-700">Preferences</p>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-600">Match Email Alerts</span>
              <input
                type="checkbox"
                checked={prefs.emailMatches}
                onChange={() => handleTogglePref('emailMatches')}
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-600">In-App Message Toasts</span>
              <input
                type="checkbox"
                checked={prefs.toastMessages}
                onChange={() => handleTogglePref('toastMessages')}
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-600">Browser Push Alerts</span>
              <input
                type="checkbox"
                checked={prefs.pushAlerts}
                onChange={() => handleTogglePref('pushAlerts')}
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
