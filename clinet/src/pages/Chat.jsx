import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { io } from 'socket.io-client';
import api from '../api/axios';
import { fetchMatches } from '../api/discoveryService';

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

function Chat() {
  const { matchId } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const token = localStorage.getItem('token');
  const myId = useMemo(() => getCurrentUserId(), []);

  const [matchList, setMatchList] = useState([]);
  const [matchesLoaded, setMatchesLoaded] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [partnerName, setPartnerName] = useState(state?.partner?.name || 'Matched User');
  const [isTyping, setIsTyping] = useState(false);
  const [alertText, setAlertText] = useState('');
  const [error, setError] = useState(null);

  const socketRef = useRef(null);
  const bottomRef = useRef(null);
  const typingTimerRef = useRef(null);

  useEffect(() => {
    if (!token) return;
    let active = true;

    fetchMatches()
      .then((list) => {
        if (!active) return;
        setMatchList(list);
        setMatchesLoaded(true);
        if (!matchId && list.length > 0) {
          const first = list[0];
          navigate(`/chat/${first.matchId}`, {
            replace: true,
            state: { partner: first.user || first.partner },
          });
        }
      })
      .catch(() => {
        if (active) setMatchesLoaded(true);
      });

    return () => {
      active = false;
    };
  }, [token, matchId, navigate]);

  useEffect(() => {
    if (!token || !matchId) return;
    let active = true;

    api
      .get(`/messages/${matchId}`)
      .then(({ data }) => {
        if (!active) return;
        setMessages(data.messages || []);
        if (state?.partner?.name) {
          setPartnerName(state.partner.name);
        } else if (data.partnerId) {
          return api.get(`/users/public/${data.partnerId}`).then((res) => {
            if (active && res.data?.user?.name) {
              setPartnerName(res.data.user.name);
            }
          });
        }
        return null;
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || 'Unable to load chat messages.');
        }
      });

    const socket = io(SOCKET_URL, { auth: { token } });
    socketRef.current = socket;

    socket.emit('joinRoom', matchId);

    socket.on('receiveMessage', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on('userTyping', () => setIsTyping(true));
    socket.on('userStoppedTyping', () => setIsTyping(false));
    socket.on('newMessageAlert', (payload) => {
      if (payload?.senderId !== myId) {
        setAlertText('New message received');
        setTimeout(() => setAlertText(''), 2200);
      }
    });

    return () => {
      active = false;
      clearTimeout(typingTimerRef.current);
      socket.disconnect();
    };
  }, [matchId, token, myId, state?.partner?.name]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleInputChange = (e) => {
    setText(e.target.value);
    if (!socketRef.current || !matchId) return;

    socketRef.current.emit('typing', { matchId });
    clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      socketRef.current?.emit('stopTyping', { matchId });
    }, 1000);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim() || !socketRef.current || !matchId) return;

    socketRef.current.emit('sendMessage', {
      matchId,
      senderId: myId,
      text: text.trim(),
    });
    socketRef.current.emit('stopTyping', { matchId });
    setText('');
  };

  if (!token) {
    return (
      <main className="max-w-md mx-auto mt-16 px-4 text-center">
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">Sign in to Chat</h1>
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

  if (!matchId) {
    return (
      <main className="max-w-md mx-auto mt-16 px-4 text-center">
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">
            {matchesLoaded ? 'No Active Chats Yet' : 'Opening Chat...'}
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            {matchesLoaded
              ? 'Match with someone in Discover first, then open Chat!'
              : 'Loading your matched conversations...'}
          </p>
          {matchesLoaded && (
            <div className="mt-5 flex justify-center gap-3">
              <Link
                to="/discover"
                className="px-4 py-2 rounded-lg bg-purple-700 text-white text-sm font-semibold"
              >
                Go to Discover
              </Link>
              <Link
                to="/matches"
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-semibold"
              >
                View Matches
              </Link>
            </div>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-6">
      {matchList.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-2">
          {matchList.map((m) => {
            const p = m.user || m.partner;
            const active = m.matchId === matchId;
            return (
              <Link
                key={m.matchId}
                to={`/chat/${m.matchId}`}
                state={{ partner: p }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition shrink-0 ${
                  active
                    ? 'bg-purple-700 text-white border-purple-700'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-purple-300'
                }`}
              >
                {p?.name || 'User'}
              </Link>
            );
          })}
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col h-[520px] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-gray-200 flex items-center justify-between bg-purple-50/60">
          <div>
            <h1 className="font-bold text-gray-900">{partnerName}</h1>
            <p className="text-xs text-purple-700 h-4">
              {isTyping ? 'typing...' : alertText || 'Live Socket.io room connected'}
            </p>
          </div>
          <Link
            to="/matches"
            className="text-xs font-semibold text-gray-600 hover:text-purple-700 px-3 py-1.5 rounded-lg border border-gray-200 bg-white"
          >
            Back to Matches
          </Link>
        </div>

        {error && (
          <div className="px-4 py-2 bg-red-50 text-red-700 text-xs border-b border-red-100">
            {error}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-gray-50/50">
          {messages.length === 0 ? (
            <p className="text-center text-xs text-gray-400 mt-12">
              No messages yet. Say hello to start the conversation!
            </p>
          ) : (
            messages.map((m, idx) => {
              const isOwn = m.senderId === myId || m.senderId?._id === myId;
              return (
                <div
                  key={m._id || idx}
                  className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[75%] px-3.5 py-2 rounded-2xl text-sm ${
                      isOwn
                        ? 'bg-purple-700 text-white rounded-br-xs'
                        : 'bg-white border border-gray-200 text-gray-800 rounded-bl-xs'
                    }`}
                  >
                    <p>{m.text}</p>
                    <span
                      className={`block text-[10px] mt-1 ${
                        isOwn ? 'text-purple-200 text-right' : 'text-gray-400'
                      }`}
                    >
                      {m.createdAt
                        ? new Date(m.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        : 'Now'}
                    </span>
                  </div>
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={handleSend}
          className="p-3 border-t border-gray-200 bg-white flex items-center gap-2"
        >
          <input
            type="text"
            value={text}
            onChange={handleInputChange}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-purple-600"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="px-5 py-2.5 rounded-xl bg-purple-700 text-white text-sm font-semibold hover:bg-purple-800 transition cursor-pointer disabled:opacity-40"
          >
            Send
          </button>
        </form>
      </div>
    </main>
  );
}

export default Chat;
