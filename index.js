const express = require("express");
const { createServer } = require("node:http");
const dotenv = require("dotenv");
const app = express();
const server = createServer(app);
const { join } = require("node:path");
const { Server } = require("socket.io");

dotenv.config();

const io = new Server(server);
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "./frontend/index.html"));
});

io.on("connection", (socket) => {
  console.log("A user connected");

  socket.on("chat message", (msg) => {
    console.log("message: " + msg);

    // broadcast message to all users
    io.emit("chat message", msg);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

// IMPORTANT FIX — use server.listen, NOT app.listen
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
