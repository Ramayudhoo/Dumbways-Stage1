import { toBase64 } from "./utils/file.js";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "./api/project.api.js";
import { renderProjects } from "./ui/renderProject.js";
import { showDetailModal, showEditModal } from "./ui/modal.js";

document.addEventListener("DOMContentLoaded", async () => {
  const form = document.querySelector("#projectForm");
  const container = document.getElementById("projectCards");

  let projects = await getProjects();
  renderProjects(container, projects);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const img = formFile.files[0];
    const imageBase64 = img ? await toBase64(img) : "";

    const data = {
      project_name: Projectname.value,
      description: Description.value,
      start_date: startDate.value,
      end_date: endDate.value,
      technologies: [
        ...document.querySelectorAll("input[type=checkbox]:checked"),
      ].map((c) => c.value),
      image_url: imageBase64,
    };

    const newProject = await createProject(data);
    projects.unshift(newProject);
    renderProjects(container, projects);
    form.reset();
  });

  window.showDetail = (i) => showDetailModal(projects[i]);
  window.editProject = (i) => showEditModal(projects[i], i);

  window.deleteCard = async (i) => {
    await deleteProject(projects[i].id);
    projects.splice(i, 1);
    renderProjects(container, projects);
  };

  window.saveEdit = async () => {
    const index = editIndex.value;
    const updated = await updateProject(projects[index].id, {
      project_name: editProjectName.value,
      description: editDescription.value,
      start_date: editStartDate.value,
      end_date: editEndDate.value,
      technologies: [
        ...document.querySelectorAll("#editModal input[type=checkbox]:checked"),
      ].map((c) => c.value),
      image_url: projects[index].image_url,
    });

    projects[index] = updated;
    renderProjects(container, projects);
    bootstrap.Modal.getInstance(editModal).hide();
  };
});
