const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const Message = require('./models/Message');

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
    socket.on('joinRoom', (matchId) => {
      if (matchId) socket.join(matchId);
    });

    socket.on('sendMessage', async ({ matchId, senderId, text }) => {
      try {
        if (!matchId || !text || !text.trim()) return;
        const resolvedSender = socket.user?.id || senderId;
        if (!resolvedSender) return;

        const msg = await Message.create({
          matchId,
          senderId: resolvedSender,
          text: text.trim(),
        });

        io.to(matchId).emit('receiveMessage', msg);
        socket.to(matchId).emit('newMessageAlert', {
          matchId,
          senderId: resolvedSender,
          text: msg.text,
        });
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
