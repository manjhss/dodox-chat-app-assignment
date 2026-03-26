const config = require('../config');
const roomState = require('./roomState');

function setupSocketHandlers(io, socket) {
  socket.on('join', (data, ack) => {
    try {
      if (roomState.getUserCount() >= config.MAX_USERS) {
        if (ack) ack({ ok: false, error: 'room is full' });
        socket.emit('room:full');
        return;
      }
      
      const username = data?.username?.trim();
      
      if (!username) {
        if (ack) ack({ ok: false, error: 'username is required' });
        return;
      }
      
      if (roomState.isUsernameTaken(username)) {
        if (ack) ack({ ok: false, error: 'username already taken' });
        return;
      }
      
      roomState.addUser(socket.id, username);
      
      socket.emit('joined', {
        username,
        users: roomState.getAllUsers()
      });
      
      socket.broadcast.emit('user:joined', {
        username,
        users: roomState.getAllUsers()
      });
      
      if (ack) ack({ ok: true });
    } catch (error) {
      console.error('error in join handler:', error);
      if (ack) ack({ ok: false, error: 'server error' });
    }
  });

  socket.on('leave', () => {
    try {
      handleDisconnect(io, socket);
    } catch (error) {
      console.error('error in leave handler:', error);
    }
  });

  socket.on('disconnect', () => {
    try {
      handleDisconnect(io, socket);
    } catch (error) {
      console.error('error in disconnect handler:', error);
    }
  });
}

function handleDisconnect(io, socket) {
  const username = roomState.getUser(socket.id);
  if (username) {
    roomState.removeUser(socket.id);
    
    io.emit('user:left', {
      username,
      users: roomState.getAllUsers()
    });
  }
}

module.exports = { setupSocketHandlers };
