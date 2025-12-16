const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;
const authRoutes = require("../routes/auth.routes");

// middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Serve static files dari folder assets
app.use("/assets", express.static(path.join(__dirname, "..", "assets")));

// static
app.use(express.static(path.join(__dirname, "../views")));

//  ROUTES
const projectRoutes = require("../routes/project.routes");
app.use("/api/projects", projectRoutes); // ✅ HARUS router

//  AUTH ROUTES
app.use("/api/auth", authRoutes);

// pages
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/index.html"));
});

app.get("/projects", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/Myproject.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/contact.html"));
});

// Auth pages
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/login.html"));
});

app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/register.html"));
});

// start server
app.listen(PORT, () => {
  console.log(`🔥 Server running at http://localhost:${PORT}`);
});
