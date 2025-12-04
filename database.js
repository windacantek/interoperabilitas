// database.js
import mysql from "mysql2";

// Buat koneksi ke database
const db = mysql.createConnection({
  host: "127.0.0.1",        // IPv4 localhost
  user: "wita",             // ganti sesuai user MySQL kamu
  password: "witaspassword", // ganti sesuai password MySQL kamu
  database: "db_film"       // ganti sesuai nama database
});

// Connect ke database
db.connect((err) => {
  if (err) {
    console.error("Gagal connect ke database:", err);
  } else {
    console.log("Database connected!");
  }
});

// Export supaya bisa digunakan di server.js
export default db;
