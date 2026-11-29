require("dotenv").config();
const express = require("express");
const http = require("http");
const cookieParser = require("cookie-parser");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const noteRoutes = require("./routes/notes");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// Connect to MongoDB
connectDB();

// Middlewares
app.use(express.json());
app.use(cookieParser());

// Routes
app.get("/", (req, res) => {
  res.json({ message: "API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

// Socket.IO room-based chat
io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on("joinRoom", (room) => {
    if (!room) return;
    socket.join(room);
    console.log(`${socket.id} joined room: ${room}`);
  });

  socket.on("chatMessage", (data) => {
    if (!data || !data.room || !data.message) return;
    const sender = data.username || "Anonymous";
    console.log(`[${data.room}] ${sender}: ${data.message}`);
    io.to(data.room).emit("chatMessage", {
      room: data.room,
      username: sender,
      message: data.message,
      time: new Date().toISOString(),
    });
  });

  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
