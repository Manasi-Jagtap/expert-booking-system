const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ROUTES
const expertRoutes = require("./routes/expertRoutes.js");
const bookingRoutes = require("./routes/bookingRoutes.js");

app.use("/api/experts", expertRoutes);
app.use("/api/bookings", bookingRoutes);

app.get("/", (req, res) => res.send("API Running"));

// ⭐ SOCKET.IO SETUP ⭐
const http = require("http");
const server = http.createServer(app);
const { Server } = require("socket.io");

const io = new Server(server, {
  cors: { origin: "*" }
});

// make io available in controllers
app.set("io", io);

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  socket.on("disconnect", () => console.log("User disconnected"));
});

// DB + SERVER START
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  server.listen(5000, () => console.log("Server running on 5000"));
})
.catch(err => console.log(err));