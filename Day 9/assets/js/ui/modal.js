export function showDetailModal(project) {
  document.getElementById("modalTitle").innerText = project.project_name;
  document.getElementById("modalBody").innerHTML = `
    <img src="${project.image_url}" class="img-fluid mb-3">
    <p><strong>Description:</strong> ${project.description}</p>
    <p><strong>Start:</strong> ${project.start_date?.slice(0, 10)}</p>
    <p><strong>End:</strong> ${project.end_date?.slice(0, 10)}</p>
    <p><strong>Tech:</strong> ${project.technologies.join(", ")}</p>
  `;
  new bootstrap.Modal(document.getElementById("detailModal")).show();
}

export function showEditModal(project, index) {
  editIndex.value = index;
  editProjectName.value = project.project_name;
  editDescription.value = project.description;
  editStartDate.value = project.start_date?.slice(0, 10);
  editEndDate.value = project.end_date?.slice(0, 10);

  ["Node.js", "React.js", "Next.js", "TypeScript"].forEach((tech, i) => {
    document.getElementById(`editTech${i + 1}`).checked =
      project.technologies.includes(tech);
  });

  new bootstrap.Modal(document.getElementById("editModal")).show();
}
