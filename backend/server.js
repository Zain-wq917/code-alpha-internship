
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Smart Shopping Backend!");
});

// Test API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Smart Shopping Backend is running!"
  });
});

// Server port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Smart Shopping Server running on port ${PORT}`);
});
