const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

const rooms = {}; // store rooms

// Generate room code
function generateRoomCode() {
  return Math.random().toString(36).substring(2, 7).toUpperCase();
}

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Create Room
  socket.on("create_room", () => {
    const roomCode = generateRoomCode();

    rooms[roomCode] = {
      players: [socket.id],
    };

    socket.join(roomCode);

    socket.emit("room_created", roomCode);
  });

  // Join Room
  socket.on("join_room", (roomCode) => {
    if (rooms[roomCode]) {
      rooms[roomCode].players.push(socket.id);
      socket.join(roomCode);

      socket.emit("room_joined", roomCode);
      io.to(roomCode).emit("player_joined");
    } else {
      socket.emit("error", "Room not found");
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});

//IPv4 Address. . . . . . . . . . . : 192.168.1.88