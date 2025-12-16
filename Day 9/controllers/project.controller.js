const pool = require("../config/db");

exports.getProjects = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM projects ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.createProject = async (req, res) => {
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
    res.status(500).json({ message: "Server Error" });
  }
};

exports.updateProject = async (req, res) => {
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
    res.status(500).json({ message: "Server Error" });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    await pool.query("DELETE FROM projects WHERE id=$1", [req.params.id]);
    res.json({ message: "Project deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};
