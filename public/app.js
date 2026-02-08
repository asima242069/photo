const grid = document.getElementById("grid");
const note = document.getElementById("note");

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");

async function loadPhotos() {
  try {
    const res = await fetch("/api/photos/public");
    const photos = await res.json();

    if (!Array.isArray(photos) || photos.length === 0) {
      note.textContent = "No public photos yet.";
      note.classList.remove("hidden");
      return;
    }

    render(photos);
  } catch {
    note.textContent = "Failed to load photos.";
    note.classList.remove("hidden");
  }
}

function render(photos) {
  grid.innerHTML = "";

  photos.forEach(p => {
    const div = document.createElement("div");
    div.className = "card";
    div.style.cursor = "pointer";

    div.innerHTML = `
      <img src="${p.imageUrl}" alt="${p.title || "photo"}" />
      <div class="card-body">
        <h3>${p.title || "Untitled"}</h3>

        <div style="display:flex;align-items:center;gap:8px;margin-top:8px;">
          ${
            p.user?.avatarUrl
              ? `<img src="${p.user.avatarUrl}" style="width:26px;height:26px;border-radius:50%;object-fit:cover;">`
              : `<div style="width:26px;height:26px;border-radius:50%;background:#e3d5c6;"></div>`
          }
          <span style="font-size:13px;color:var(--muted);">
            ${p.user?.username || "Unknown"}
          </span>
        </div>

        <span class="tag">${p.category || "general"}</span>
      </div>
    `;

    div.onclick = () => openModal(p);
    grid.appendChild(div);
  });
}

function openModal(photo) {
  modalImg.src = photo.imageUrl;
  modalTitle.textContent = photo.title || "Photo";
  modalMeta.textContent = photo.user?.username || "";
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.add("hidden");
  modalImg.src = "";
  document.body.style.overflow = "";
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

loadPhotos();
