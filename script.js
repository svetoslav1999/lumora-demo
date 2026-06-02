const SHOTS = [
  ["01-login.png", "Acceso"],
  ["02-dashboard.png", "Dashboard"],
  ["03-agenda.png", "Agenda"],
  ["04-clients.png", "Clientes (CRM)"],
  ["05-invoices.png", "Facturación"],
  ["06-inventory.png", "Inventario"],
  ["07-settings.png", "Configuración"],
];

const grid = document.getElementById("galleryGrid");
SHOTS.forEach(([file, caption]) => {
  const fig = document.createElement("figure");
  fig.className = "shot";
  fig.innerHTML = `<img src="assets/screenshots/${file}" alt="${caption}" loading="lazy" />
    <figcaption>${caption}</figcaption>`;
  fig.addEventListener("click", () => openLightbox(`assets/screenshots/${file}`, caption));
  grid.appendChild(fig);
});

const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCaption");
function openLightbox(src, caption) {
  lbImg.src = src; lbImg.alt = caption; lbCap.textContent = caption;
  lb.hidden = false; document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lb.hidden = true; lbImg.src = ""; document.body.style.overflow = "";
}
document.getElementById("lbClose").addEventListener("click", closeLightbox);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLightbox(); });

const nav = document.getElementById("nav");
addEventListener("scroll", () => {
  nav.style.boxShadow = scrollY > 10 ? "0 8px 24px -16px rgba(58,46,46,.3)" : "none";
});
