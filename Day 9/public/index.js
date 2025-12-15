document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#projectForm");
  const CardsContainer = document.getElementById("projectCards");

  let projects = [];

  // Ambil semua project dari backend
  async function fetchProjects() {
    try {
      console.log("Fetching projects from backend...");
      const res = await fetch("/api/projects");
      console.log("Response status:", res.status);
      projects = await res.json();
      console.log("Projects loaded:", projects);
      renderProjects();
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  }

  fetchProjects();

  // SUBMIT FORM → POST ke backend
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const projectName = document.getElementById("Projectname").value.trim();
    const description = document.getElementById("Description").value.trim();
    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;
    const img = document.getElementById("formFile").files[0];

    const technologies = [];
    if (document.getElementById("tech1").checked) technologies.push("Node.js");
    if (document.getElementById("tech2").checked) technologies.push("React.js");
    if (document.getElementById("tech3").checked) technologies.push("Next.js");
    if (document.getElementById("tech4").checked)
      technologies.push("TypeScript");

    let imageBase64 = "";
    if (img) imageBase64 = await toBase64(img);

    const projectData = {
      project_name: projectName,
      description,
      start_date: startDate,
      end_date: endDate,
      technologies,
      image_url: imageBase64,
    };

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(projectData),
      });
      console.log("POST response status:", res.status);
      const newProject = await res.json();
      console.log("New project added:", newProject);
      projects.unshift(newProject);
      renderProjects();
      form.reset();
      alert("Project added successfully!");
    } catch (err) {
      console.error("Error adding project:", err);
    }
  });

  // SHOW EDIT MODAL
  window.showEdit = function (index) {
    const project = projects[index];

    document.getElementById("editIndex").value = index;
    document.getElementById("editProjectName").value = project.project_name;
    document.getElementById("editDescription").value = project.description;
    document.getElementById("editStartDate").value = project.start_date?.slice(
      0,
      10
    );
    document.getElementById("editEndDate").value = project.end_date?.slice(
      0,
      10
    );

    document.getElementById("editTech1").checked =
      project.technologies.includes("Node.js");
    document.getElementById("editTech2").checked =
      project.technologies.includes("React.js");
    document.getElementById("editTech3").checked =
      project.technologies.includes("Next.js");
    document.getElementById("editTech4").checked =
      project.technologies.includes("TypeScript");

    const modal = new bootstrap.Modal(document.getElementById("editModal"));
    modal.show();
  };
  window.editProject = window.showEdit;

  // SAVE EDIT → PUT ke backend
  window.saveEdit = async function () {
    const index = document.getElementById("editIndex").value;
    const project = projects[index];
    const fileInput = document.getElementById("editImage").files[0];

    let updatedImg = project.image_url;
    if (fileInput) {
      updatedImg = await toBase64(fileInput);
    }

    const updatedTech = [];
    if (document.getElementById("editTech1").checked)
      updatedTech.push("Node.js");
    if (document.getElementById("editTech2").checked)
      updatedTech.push("React.js");
    if (document.getElementById("editTech3").checked)
      updatedTech.push("Next.js");
    if (document.getElementById("editTech4").checked)
      updatedTech.push("TypeScript");

    const updatedData = {
      project_name: document.getElementById("editProjectName").value,
      description: document.getElementById("editDescription").value,
      start_date: document.getElementById("editStartDate").value,
      end_date: document.getElementById("editEndDate").value,
      technologies: updatedTech,
      image_url: updatedImg,
    };

    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      const updatedProject = await res.json();
      projects[index] = updatedProject;
      renderProjects();

      const modal = bootstrap.Modal.getInstance(
        document.getElementById("editModal")
      );
      modal.hide();
      alert("Project updated successfully!");
    } catch (err) {
      console.error("Error updating project:", err);
    }
  };

  // DELETE PROJECT → DELETE ke backend
  window.deleteCard = async function (index) {
    const project = projects[index];
    try {
      await fetch(`/api/projects/${project.id}`, { method: "DELETE" });
      projects.splice(index, 1);
      renderProjects();
      alert("Project deleted successfully!");
    } catch (err) {
      console.error("Error deleting project:", err);
    }
  };

  // SHOW DETAIL MODAL
  window.showDetail = function (index) {
    const project = projects[index];
    document.getElementById("modalTitle").innerText = project.project_name;
    document.getElementById("modalBody").innerHTML = `
    <img src="${
      project.image_url
    }" class="img-fluid mb-3" style="object-fit:cover;">
    <p><strong>Description:</strong> ${project.description}</p>
    <p><strong>Start Date:</strong> ${project.start_date?.slice(0, 10)}</p>
    <p><strong>End Date:</strong> ${project.end_date?.slice(0, 10)}</p>
    <p><strong>Technologies:</strong> ${project.technologies.join(", ")}</p>
  `;
    const myModal = new bootstrap.Modal(document.getElementById("detailModal"));
    myModal.show();
  };
  // Helper: convert file → base64
  function toBase64(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }

  // RENDER PROJECT CARDS
  function renderProjects(list = projects) {
    CardsContainer.innerHTML = list
      .map(
        (p, index) => `
      <div class="col-md-4">
        <div class="card shadow">
          <img src="${
            p.image_url
          }" class="card-img-top" style="height:220px;object-fit:cover;">
          <div class="card-body">
            <h5 class="card-title">${p.project_name}</h5>
            <p><strong>Start Date - End Date:</strong>
            <p class="text-muted">
            ${p.start_date?.slice(0, 10)} → ${p.end_date?.slice(0, 10)}</p>
            </p>
            <p><strong>Tech:</strong> ${p.technologies.join(", ")}</p>
            <button class="btn btn-info mb-2" onclick="showDetail(${index})">Detail</button>
            <button class="btn btn-warning mb-2" onclick="editProject(${index})">Edit</button>
            <button class="btn btn-danger" onclick="deleteCard(${index})">Delete</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");
  }
});
