const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// ✅ FIXED CORS (allow frontend 8080)
app.use(
  cors({
    origin: "http://localhost:8080",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.use(express.json());

// ===== MYSQL CONNECTION =====
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Pratik@123",
  database: "mumba_festival",
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

// ===== TEST ROUTE =====
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

// ===== ONBOARDING ROUTE =====
app.post("/api/onboarding", (req, res) => {
  console.log("📦 Received body:", req.body);

  const { clerkId, name, email, role } = req.body;

  if (!clerkId || !email || !role) {
    return res.status(400).json({ success: false, message: "Missing fields" });
  }

  const sql = `
    INSERT INTO users (clerk_id, name, email, role)
    VALUES (?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE 
      name = VALUES(name),
      email = VALUES(email),
      role = VALUES(role)
  `;

  db.query(sql, [clerkId, name || "", email, role], (err) => {
    if (err) {
      console.error("❌ DB ERROR:", err);
      return res.status(500).json({ success: false, error: err.message });
    }

    console.log("✅ User saved");
    res.status(200).json({ success: true });
  });
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
