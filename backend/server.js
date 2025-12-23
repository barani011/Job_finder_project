const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ====== Connect to XAMPP MySQL ======
const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root", // default XAMPP user
  password: "root123", // default password in XAMPP is empty
  database: "jobfinder",
});

db.connect((err) => {
  if (err) throw err;
  console.log("Connected to MySQL database (XAMPP)");
});

// ====== REGISTER USER ======
app.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ error: "All fields required" });

  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
    [username, email, hashedPassword],
    (err, result) => {
      if (err) return res.status(500).json({ error: "User already exists" });
      res.json({ message: "User registered successfully" });
    }
  );
});

// ====== LOGIN USER ======
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "All fields required" });

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (results.length === 0) return res.status(400).json({ error: "User not found" });

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: "Incorrect password" });

    res.json({ message: "Login successful", user: { id: user.id, username: user.username } });
  });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
