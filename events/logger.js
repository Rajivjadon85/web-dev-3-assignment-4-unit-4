const EventEmitter = require("events");

const appLogger = new EventEmitter();

appLogger.on("userRegistered", (user) => {
  console.log(`[EVENT] New user signed up: ${user.username} (${user.email})`);
});

appLogger.on("userLoggedIn", (user) => {
  console.log(`[EVENT] User logged in: ${user.username}`);
});

appLogger.on("noteCreated", (data) => {
  console.log(`[EVENT] Note created by ${data.userId}: "${data.title}"`);
});

module.exports = appLogger;
