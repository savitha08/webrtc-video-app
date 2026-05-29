
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {

  console.log("User Connected:", socket.id);

  socket.on("join-room", (roomId) => {

    socket.join(roomId);

    console.log(`${socket.id} joined ${roomId}`);

    socket.to(roomId).emit("user-joined", {
      userId: socket.id
    });

  });

  socket.on("offer", ({ roomId, offer }) => {

    socket.to(roomId).emit("offer", {
      offer,
      userId: socket.id
    });

  });

  socket.on("answer", ({ roomId, answer }) => {

    socket.to(roomId).emit("answer", {
      answer,
      userId: socket.id
    });

  });

  socket.on("ice-candidate", ({ roomId, candidate }) => {

    socket.to(roomId).emit(
      "ice-candidate",
      candidate
    );

  });

  socket.on("chat-message", ({ roomId, message }) => {

    socket.to(roomId).emit(
      "chat-message",
      message
    );

  });

  socket.on("disconnect", () => {

    console.log("User Disconnected");

  });

});

server.listen(5000, () => {

  console.log("Server running on port 5000");

});