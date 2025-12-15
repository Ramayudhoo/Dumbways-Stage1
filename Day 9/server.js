const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// 🔥 IMPORT POOL DARI db.js
const pool = require("./db");

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Public folder
app.use(express.static(path.join(__dirname, "public")));

// ================= API =================

// GET all projects
app.get("/api/projects", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM projects ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("GET /api/projects error:", err.message);
    res.status(500).send("Server Error");
  }
});

// POST project
app.post("/api/projects", async (req, res) => {
  try {
    const {
      project_name,
      description,
      start_date,
      end_date,
      technologies,
      image_url,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO projects 
      (project_name, description, start_date, end_date, technologies, image_url)
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING *`,
      [project_name, description, start_date, end_date, technologies, image_url]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("POST error:", err.message);
    res.status(500).send("Server Error");
  }
});

// PUT project
app.put("/api/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const {
      project_name,
      description,
      start_date,
      end_date,
      technologies,
      image_url,
    } = req.body;

    const result = await pool.query(
      `UPDATE projects SET
        project_name=$1,
        description=$2,
        start_date=$3,
        end_date=$4,
        technologies=$5,
        image_url=$6,
        updated_at=NOW()
       WHERE id=$7
       RETURNING *`,
      [
        project_name,
        description,
        start_date,
        end_date,
        technologies,
        image_url,
        id,
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("PUT error:", err.message);
    res.status(500).send("Server Error");
  }
});

// DELETE project
app.delete("/api/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM projects WHERE id=$1", [id]);
    res.json({ message: "Project deleted" });
  } catch (err) {
    console.error("DELETE error:", err.message);
    res.status(500).send("Server Error");
  }
});

// ================= PAGE ROUTES =================

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views/index.html"));
});

app.get("/projects", (req, res) => {
  res.sendFile(path.join(__dirname, "views/MyProject.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views/contact.html"));
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
