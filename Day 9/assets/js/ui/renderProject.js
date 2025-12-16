export function renderProjects(container, projects) {
  container.innerHTML = projects
    .map(
      (p, index) => `
      <div class="col-md-4">
        <div class="card shadow">
          <img src="${
            p.image_url
          }" class="card-img-top" style="height:220px;object-fit:cover;">
          <div class="card-body">
            <h5 class="card-title">${p.project_name}</h5>
            <p class="text-muted">
              ${p.start_date?.slice(0, 10)} → ${p.end_date?.slice(0, 10)}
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
