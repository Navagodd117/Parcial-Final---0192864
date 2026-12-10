/* ===== Configuración: cambia estos datos ===== */
const WHATSAPP_NUMBER = "573000000000"; // Código país + número, sin + ni espacios

const PRODUCTS = [
  {
    id: "amber-rouge",
    brand: "Orientica · Luxury Collection",
    name: "Amber Rouge",
    short: "Eau de parfum oriental en un frasco rojo con filigrana rosa dorada.",
    desc: "Un perfume cálido y envolvente de la Luxury Collection de Orientica. Su frasco ornamentado y su caja roja lo hacen un regalo que se luce desde que se abre.",
    tags: ["Eau de parfum", "Ámbar", "Oriental", "Para ocasiones especiales"],
    images: ["images/Imagen_catalogo_1.avif", "images/Imagen_catalogo_3.webp"]
  },
  {
    id: "amber-oud-black",
    brand: "Al Haramain",
    name: "Amber Oud Black Edition",
    short: "Ámbar y oud en un frasco dorado y negro, elegante y minimalista.",
    desc: "La edición Black de la línea Amber Oud de Al Haramain, una casa árabe con presencia desde 1970. Aroma intenso y sofisticado, con presentación sobria en dorado y negro.",
    tags: ["Eau de parfum", "Ámbar", "Oud", "Uso diario o de noche"],
    images: ["images/Imagen_catalogo_2.avif", "images/Imagen_catalogo_4.webp"]
  }
];

/* ===== Utilidades ===== */
const $ = (sel) => document.querySelector(sel);

function waLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/* ===== Catálogo ===== */
const grid = $("#productGrid");

PRODUCTS.forEach((p) => {
  const card = document.createElement("button");
  card.className = "card";
  card.type = "button";
  card.setAttribute("aria-label", `Ver detalles de ${p.name}`);
  card.innerHTML = `
    <img src="${p.images[0]}" alt="${p.brand} ${p.name}" width="600" height="600" loading="lazy">
    <div class="card-body">
      <p class="brand">${p.brand}</p>
      <h3>${p.name}</h3>
      <p>${p.short}</p>
      <span class="see">Ver detalles</span>
    </div>`;
  card.addEventListener("click", () => openModal(p));
  grid.appendChild(card);
});

/* Selector del formulario */
const select = $("#perfume");
select.innerHTML =
  `<option value="">Quiero una recomendación</option>` +
  PRODUCTS.map((p) => `<option value="${p.name}">${p.name}</option>`).join("");

/* ===== Modal ===== */
const modal = $("#modal");

function openModal(p) {
  $("#modalBrand").textContent = p.brand;
  $("#modalTitle").textContent = p.name;
  $("#modalDesc").textContent = p.desc;
  $("#modalTags").innerHTML = p.tags.map((t) => `<li>${t}</li>`).join("");
  $("#modalBuy").href = waLink(`Hola NavaEsseza, quiero pedir el perfume ${p.name}. ¿Me confirman precio y disponibilidad?`);

  const mainImg = $("#modalImg");
  const thumbs = $("#modalThumbs");
  thumbs.innerHTML = "";

  const show = (src, idx) => {
    mainImg.src = src;
    mainImg.alt = `${p.name}, foto ${idx + 1}`;
    thumbs.querySelectorAll("button").forEach((b, i) =>
      b.setAttribute("aria-current", i === idx ? "true" : "false")
    );
  };

  p.images.forEach((src, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `Ver foto ${i + 1}`);
    b.innerHTML = `<img src="${src}" alt="">`;
    b.addEventListener("click", () => show(src, i));
    thumbs.appendChild(b);
  });

  show(p.images[0], 0);
  modal.showModal();
}

$("#modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

/* ===== Menú móvil ===== */
const menuBtn = $("#menuBtn");
const nav = $("#nav");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

/* ===== Formulario → WhatsApp ===== */
const form = $("#contactForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = form.nombre.value.trim();
  const ciudad = form.ciudad.value.trim();
  const perfume = form.perfume.value;
  const mensaje = form.mensaje.value.trim();

  $("#errNombre").textContent = nombre ? "" : "Escribe tu nombre.";
  $("#errCiudad").textContent = ciudad ? "" : "Escribe tu ciudad para calcular el envío.";
  if (!nombre || !ciudad) return;

  let texto = `Hola NavaEsseza, soy ${nombre} de ${ciudad}. `;
  texto += perfume ? `Me interesa el perfume ${perfume}.` : "Quiero una recomendación de perfume.";
  if (mensaje) texto += ` ${mensaje}`;

  window.open(waLink(texto), "_blank", "noopener");
});

/* ===== Extras ===== */
$("#waFloat").href = waLink("Hola NavaEsseza, quiero información sobre sus perfumes.");
$("#year").textContent = new Date().getFullYear();
