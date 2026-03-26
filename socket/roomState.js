const users = new Map();

function addUser(socketId, username) {
  users.set(socketId, username);
}

function removeUser(socketId) {
  users.delete(socketId);
}

function getUser(socketId) {
  return users.get(socketId);
}

function getAllUsers() {
  return Array.from(users.values());
}

function getUserCount() {
  return users.size;
}

function isUsernameTaken(username) {
  return Array.from(users.values()).includes(username);
}

module.exports = {
  addUser,
  removeUser,
  getUser,
  getAllUsers,
  getUserCount,
  isUsernameTaken
};
