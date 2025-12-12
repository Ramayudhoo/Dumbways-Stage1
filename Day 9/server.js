const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Public folder untuk CSS, JS, IMAGES
app.use(express.static(path.join(__dirname, "public")));

// ROUTES / ENDPOINTS
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views/index.html"));
});

app.get("/projects", (req, res) => {
  res.sendFile(path.join(__dirname, "views/MyProject.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views/contact.html"));
});

// menjalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
