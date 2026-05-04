const express = require("express");
const morgan = require("morgan");
require("dotenv").config();
require("./db");

const app = express();

// Middleware
app.use(morgan("dev"));
app.use(express.json());

//testing route
const db = require("./db");

app.get("/database-test", (req, res) => {
  db.query("SELECT * FROM Student", (err, results) => {
    if (err) {
      return res.status(500).json({
        error: "Database query failed"
      });
    }

    res.json(results);
  });
});

// Root route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Student API"
  });
});

// GET route
app.get("/hello", (req, res) => {
  res.json({
    message: "Hello from Express"
  });
});

// POST route
app.post("/test", (req, res) => {
  res.json({
    received: req.body
  });
});

// URL parameter
app.get("/users/:id", (req, res) => {
  res.json({
    userId: req.params.id
  });
});

const studentRoutes = require("./routes/students");
app.use("/students", studentRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    error: err.message
  });
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});