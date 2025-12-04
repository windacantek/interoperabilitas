// server.js
import express from "express";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "./database.js"; // import database.js yang sudah benar

dotenv.config();
const app = express();
app.use(express.json());

// REGISTER
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.query("INSERT INTO users (username, password) VALUES (?, ?)", [username, hashed], (err) => {
    if (err) return res.status(500).json({ message: "Gagal registrasi", error: err });
    res.json({ message: "Registrasi berhasil" });
  });
});

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query("SELECT * FROM users WHERE username = ?", [username], async (err, result) => {
    if (err || result.length === 0) return res.status(401).json({ message: "User tidak ditemukan" });

    const user = result[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Password salah" });

    const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET || "secret", { expiresIn: "1h" });
    res.json({ message: "Login berhasil", token });
  });
});

// PROTECTED ROUTE (contoh sederhana)
app.get("/protected", (req, res) => {
  res.json({ message: "Ini data rahasia, hanya untuk yang login!" });
});

// START SERVER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
