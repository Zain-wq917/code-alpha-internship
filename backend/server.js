
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));
app.use("/api/orders", require("./routes/orders"));

// Home Page
app.get("/", (req, res) => {
  res.send("Welcome to Smart Shopping Backend!");
});

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Smart Shopping Backend is running!"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Smart Shopping Server running on port ${PORT}`);
});
