const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const Match = require('./models/Match');
const Message = require('./models/Message');
const User = require('./models/User');

function initSocket(server) {
  const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim());
  const io = new Server(server, {
    cors: {
      origin: allowedOrigins,
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  // Verify JWT token when client provides auth.token in handshake
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) {
      return next();
    }
    try {
      socket.user = jwt.verify(token, process.env.JWT_SECRET);
      return next();
    } catch {
      return next(new Error('Unauthorized socket token'));
    }
  });

  io.on('connection', (socket) => {
    // Join personal user room so user receives unread alerts even outside active chat
    if (socket.user?.id) {
      socket.join(`user:${socket.user.id}`);
    }

    socket.on('joinUserRoom', (userId) => {
      if (userId) socket.join(`user:${userId}`);
    });

    socket.on('joinRoom', (matchId) => {
      if (matchId) socket.join(matchId);
    });

    socket.on('sendMessage', async ({ matchId, senderId, text }) => {
      try {
        if (!matchId || !text || !text.trim()) return;
        const resolvedSender = String(socket.user?.id || senderId || '');
        if (!resolvedSender) return;

        // Ensure only matched users in this Match can message & notify each other
        const match = await Match.findById(matchId);
        if (!match) return;
        const isMatched = match.users.some((id) => id.toString() === resolvedSender);
        if (!isMatched) return;

        const msg = await Message.create({
          matchId,
          senderId: resolvedSender,
          text: text.trim(),
        });

        io.to(matchId).emit('receiveMessage', msg);

        const recipientId = match.users.find(
          (id) => id.toString() !== resolvedSender
        );
        if (recipientId) {
          const sender = await User.findById(resolvedSender).select('name');
          const alertPayload = {
            matchId: String(matchId),
            senderId: resolvedSender,
            senderName: sender?.name || 'Matched User',
            text: msg.text,
          };
          io.to(`user:${recipientId}`).emit('newMessageAlert', alertPayload);
        }
      } catch (err) {
        console.error('Socket sendMessage error:', err.message);
      }
    });

    socket.on('typing', ({ matchId }) => {
      if (matchId) socket.to(matchId).emit('userTyping');
    });

    socket.on('stopTyping', ({ matchId }) => {
      if (matchId) socket.to(matchId).emit('userStoppedTyping');
    });
  });

  return io;
}

module.exports = initSocket;
