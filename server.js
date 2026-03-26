const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const config = require('./config');
const { setupSocketHandlers } = require('./socket/handlers');

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'chat server is running',
    maxUsers: config.MAX_USERS
  });
});

io.on('connection', (socket) => {
  console.log(`client connected: ${socket.id}`);
  setupSocketHandlers(io, socket);
});

httpServer.listen(config.PORT, () => {
  console.log(`server listening on port ${config.PORT}`);
  console.log(`max users: ${config.MAX_USERS}`);
});
