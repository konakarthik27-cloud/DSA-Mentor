const express = require("express");
const cors = require("cors");

const pool = require("./config/db");
const goalRoutes = require("./routes/goalRoutes");
const codeforcesRoutes = require("./routes/codeforcesRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/goals", goalRoutes);
app.get("/", (req, res) => {
  res.send("DSA Mentor Backend is Running!");
});

// Routes
app.use("/", codeforcesRoutes);
app.use("/auth", authRoutes);

pool.connect()
  .then(() => {
    console.log("✅ Connected to PostgreSQL");
  })
  .catch((err) => {
    console.error(err);
  });

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});