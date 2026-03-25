const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
app.use(express.urlencoded({ extended: true }));
// Test route
app.get("/", (req, res) => {
  res.send("API Running");
});

// Server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
const lostRoutes = require("./routes/lostRoutes");
const foundRoutes = require("./routes/foundRoutes");

app.use("/api/lost", lostRoutes);
app.use("/api/found", foundRoutes);

const itemRoutes = require("./routes/itemRoutes");

app.use("/api/items", itemRoutes);