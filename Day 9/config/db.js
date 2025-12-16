const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres", // username PostgreSQL
  host: "localhost", // host PostgreSQL
  database: "Myproject", // nama database
  password: "qwertyu3214", // password PostgreSQL
  port: 5432, // port PostgreSQL
});

// Cek koneksi saat server dijalankan
pool.connect((err, client, release) => {
  if (err) {
    console.error("DB connection failed:", err.message);
  } else {
    console.log("Database connected successfully!");
    release();
  }
});

module.exports = pool;
