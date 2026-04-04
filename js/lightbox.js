/* =========================
   LIGHTBOX + ZOOM + DRAG + NAV
========================= */

const lightbox = document.getElementById("lightbox");
const content = document.querySelector(".lightbox-content");
const closeBtn = document.querySelector(".lightbox .close");
const prevBtn = document.querySelector(".lightbox-nav.prev");
const nextBtn = document.querySelector(".lightbox-nav.next");
const counter = document.querySelector(".lightbox-counter");

let scale = 1;
let posX = 0;
let posY = 0;
let startX = 0;
let startY = 0;
let isDragging = false;
let media = null;

let galleryItems = [];
let currentIndex = 0;

// Inicializa galleryItems
document.querySelectorAll(".gallery img, .gallery video").forEach(item => {
  galleryItems.push(item);
});

// Abrir lightbox
galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    openLightbox(index);
  });
});

function openLightbox(index) {
  currentIndex = index;
  scale = 1;
  posX = 0;
  posY = 0;
  content.innerHTML = "";

  media = galleryItems[index].cloneNode(true);
  if (media.tagName === "VIDEO") {
    media.controls = true;
    media.autoplay = false;
    media.currentTime = 0;
  }

  media.style.transform = "translate(0px, 0px) scale(1)";
  content.appendChild(media);
  lightbox.classList.add("active");
  document.body.classList.add("no-scroll");

  updateCounter();
  enablePanAndZoom(media);
}

// Actualiza contador
function updateCounter() {
  if (counter) {
    counter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
  }
}

// Navegación
function showNext() {
  currentIndex = (currentIndex + 1) % galleryItems.length;
  openLightbox(currentIndex);
}
function showPrev() {
  currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
  openLightbox(currentIndex);
}

if (nextBtn) nextBtn.addEventListener("click", showNext);
if (prevBtn) prevBtn.addEventListener("click", showPrev);

// Cerrar lightbox
function closeLightbox() {
  lightbox.classList.remove("active");
  content.innerHTML = "";
  media = null;
  document.body.classList.remove("no-scroll");
}

closeBtn.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("active")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") showNext();
  if (e.key === "ArrowLeft") showPrev();
});

// Pan & Zoom (solo desktop)
function enablePanAndZoom(el) {
  if (window.innerWidth < 768) return;

  function updateTransform() {
    if (!media) return;
    media.style.transform = `translate(${posX}px, ${posY}px) scale(${scale})`;
  }

  // Zoom con rueda
  el.addEventListener("wheel", e => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.15 : -0.15;
    scale = Math.min(Math.max(1, scale + delta), 4);
    updateTransform();
  });

  // Drag
  el.addEventListener("mousedown", e => {
    e.preventDefault();
    isDragging = true;
    startX = e.clientX - posX;
    startY = e.clientY - posY;
  });

  window.addEventListener("mousemove", e => {
    if (!isDragging) return;
    posX = e.clientX - startX;
    posY = e.clientY - startY;
    updateTransform();
  });

  window.addEventListener("mouseup", () => {
    isDragging = false;
  });
}

/* =========================
   FADE IN ON SCROLL
========================= */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
});
document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));

/* =========================
   HERO SPLIT MINIMAL (2 IMGS)
========================= */
const leftImg = document.querySelector(".hero-img.left");
const rightImg = document.querySelector(".hero-img.right");
const heroImages = document.querySelectorAll(".hero-img");
const prevHero = document.querySelector(".hero-arrow.left");
const nextHero = document.querySelector(".hero-arrow.right");

if (leftImg && rightImg) {
  const images = [
    "img/Marqueteria/dorado-brillante.jpeg",
    "img/Marqueteria/negro-mate.jpeg",
    "img/Marqueteria/hueso-mate.jpeg",
    "img/Vidrieria/1.jpeg",
    "img/Vidrieria/5.jpeg",
    "img/Vidrieria/12.jpeg",
    "img/Vidrieria/20.jpeg"
  ];

  function getRandomImage(exclude) {
    let img;
    do {
      img = images[Math.floor(Math.random() * images.length)];
    } while (img === exclude);
    return img;
  }

  leftImg.style.backgroundImage = `url('${getRandomImage()}')`;
  rightImg.style.backgroundImage = `url('${getRandomImage()}')`;
}

let currentHeroIndex = 0;

function showHeroImage(index) {
  heroImages.forEach(img => img.classList.remove("active"));
  heroImages[index].classList.add("active");
}

if (nextHero) nextHero.addEventListener("click", () => {
  currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;
  showHeroImage(currentHeroIndex);
});
if (prevHero) prevHero.addEventListener("click", () => {
  currentHeroIndex = (currentHeroIndex - 1 + heroImages.length) % heroImages.length;
  showHeroImage(currentHeroIndex);
});
