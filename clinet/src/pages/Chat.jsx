import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { io } from 'socket.io-client';
import api from '../api/axios';
import { fetchMatches } from '../api/discoveryService';
import { useUnread } from '../context/unreadContext';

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
  const { state } = useLocation();
  const token = localStorage.getItem('token');
  const myId = useMemo(() => getCurrentUserId(), []);
  const { unreadByMatch, markMatchRead } = useUnread();

  const [matchList, setMatchList] = useState([]);
  const [matchesLoaded, setMatchesLoaded] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [fetchedPartner, setFetchedPartner] = useState(null);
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
      })
      .catch(() => {
        if (active) setMatchesLoaded(true);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const activeMatch = useMemo(
    () => matchList.find((m) => m.matchId === matchId),
    [matchList, matchId]
  );

  const activePartner =
    state?.partner || activeMatch?.user || activeMatch?.partner || fetchedPartner;
  const partnerName = activePartner?.name || 'Matched User';

  useEffect(() => {
    if (!token || !matchId) return;
    let active = true;

    api
      .get(`/messages/${matchId}`)
      .then(({ data }) => {
        if (!active) return;
        setError(null);
        setIsTyping(false);
        setMessages(data.messages || []);
        markMatchRead(matchId);
        if (data.partnerId) {
          return api.get(`/users/public/${data.partnerId}`).then((res) => {
            if (active && res.data?.user) {
              setFetchedPartner(res.data.user);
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

    const joinActiveRoom = () => {
      socket.emit('joinRoom', matchId);
    };
    socket.on('connect', joinActiveRoom);
    if (socket.connected) joinActiveRoom();

    let remoteTypingReset = null;

    socket.on('receiveMessage', (msg) => {
      setMessages((prev) => [...prev, msg]);
      setIsTyping(false);
      if (msg?.senderId !== myId) {
        markMatchRead(matchId);
      }
    });

    socket.on('userTyping', () => {
      setIsTyping(true);
      clearTimeout(remoteTypingReset);
      remoteTypingReset = setTimeout(() => setIsTyping(false), 3000);
    });
    socket.on('userStoppedTyping', () => {
      clearTimeout(remoteTypingReset);
      setIsTyping(false);
    });
    socket.on('newMessageAlert', (payload) => {
      if (payload?.senderId !== myId) {
        setAlertText('New message received');
        setTimeout(() => setAlertText(''), 2200);
      }
    });

    return () => {
      active = false;
      clearTimeout(typingTimerRef.current);
      clearTimeout(remoteTypingReset);
      socket.disconnect();
    };
  }, [matchId, token, myId, markMatchRead]);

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
    }, 2200);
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

  return (
    <main className="max-w-5xl mx-auto px-4 py-6">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm flex h-[560px] overflow-hidden">
        {/* Left Sidebar — Matched Profiles List (Inbox) */}
        <aside
          className={`${
            matchId ? 'hidden md:flex' : 'flex'
          } w-full md:w-80 border-r border-gray-200 flex-col bg-white shrink-0`}
        >
          <div className="px-4 py-3.5 border-b border-gray-200 flex items-center justify-between bg-gray-50/70">
            <div>
              <h1 className="font-bold text-gray-900 text-base">Messages</h1>
              <p className="text-xs text-gray-500">
                {matchList.length} matched {matchList.length === 1 ? 'profile' : 'profiles'}
              </p>
            </div>
            <Link
              to="/matches"
              className="text-xs font-semibold text-purple-700 hover:underline"
            >
              Matches
            </Link>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
            {!matchesLoaded ? (
              <p className="p-4 text-xs text-gray-500">Loading matched profiles...</p>
            ) : matchList.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-sm font-semibold text-gray-700">No matches yet</p>
                <p className="text-xs text-gray-500 mt-1">
                  Like profiles in Discover to start chatting!
                </p>
                <Link
                  to="/discover"
                  className="inline-block mt-4 px-4 py-2 rounded-lg bg-purple-700 text-white text-xs font-semibold"
                >
                  Go to Discover
                </Link>
              </div>
            ) : (
              matchList.map((m) => {
                const p = m.user || m.partner;
                const isSelected = m.matchId === matchId;
                return (
                  <Link
                    key={m.matchId}
                    to={`/chat/${m.matchId}`}
                    state={{ partner: p }}
                    className={`flex items-center gap-3 px-4 py-3.5 transition ${
                      isSelected
                        ? 'bg-purple-50 border-l-4 border-l-purple-700'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center overflow-hidden shrink-0">
                      {p?.avatarUrl ? (
                        <img
                          src={p.avatarUrl}
                          alt={p.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        p?.name?.[0]?.toUpperCase() || 'U'
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-sm text-gray-900 truncate">
                        {p?.name || 'User'}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {p?.bio || 'Click to open chat'}
                      </p>
                    </div>
                    {(unreadByMatch[m.matchId] || 0) > 0 && (
                      <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-red-600 text-white shrink-0">
                        {unreadByMatch[m.matchId]}
                      </span>
                    )}
                  </Link>
                );
              })
            )}
          </div>
        </aside>

        {/* Right Panel — Selected Chat Conversation or Empty Prompt */}
        <section
          className={`${
            matchId ? 'flex' : 'hidden md:flex'
          } flex-1 flex-col bg-gray-50/40 min-w-0`}
        >
          {!matchId ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-3">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-gray-900">Your Conversations</h2>
              <p className="text-sm text-gray-500 mt-1 max-w-xs">
                Click any matched profile on the left to open their chat and message in real time.
              </p>
            </div>
          ) : (
            <>
              <div className="px-5 py-3.5 border-b border-gray-200 flex items-center justify-between bg-white">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-700 font-bold text-sm flex items-center justify-center overflow-hidden shrink-0">
                    {activePartner?.avatarUrl ? (
                      <img
                        src={activePartner.avatarUrl}
                        alt={partnerName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      partnerName?.[0]?.toUpperCase() || 'U'
                    )}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-bold text-gray-900 truncate">{partnerName}</h2>
                    <p
                      className={`text-xs h-4 font-medium ${
                        isTyping ? 'text-green-600 animate-pulse' : 'text-purple-700'
                      }`}
                    >
                      {isTyping
                        ? `${partnerName} is typing...`
                        : alertText || 'Live Socket.io room connected'}
                    </p>
                  </div>
                </div>
                <Link
                  to="/chat"
                  className="text-xs font-semibold text-gray-600 hover:text-purple-700 px-3 py-1.5 rounded-lg border border-gray-200 bg-white shrink-0"
                >
                  All Chats
                </Link>
              </div>

              {error && (
                <div className="px-4 py-2 bg-red-50 text-red-700 text-xs border-b border-red-100">
                  {error}
                </div>
              )}

              <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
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
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="px-4 py-2.5 rounded-2xl rounded-bl-xs bg-white border border-purple-200 text-xs text-purple-700 font-medium flex items-center gap-1.5 shadow-xs">
                      <span>{partnerName} is typing</span>
                      <span className="inline-flex gap-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600 animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600 animate-bounce [animation-delay:150ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600 animate-bounce [animation-delay:300ms]" />
                      </span>
                    </div>
                  </div>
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
            </>
          )}
        </section>
      </div>
    </main>
  );
}

export default Chat;
