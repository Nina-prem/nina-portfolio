// Typing effect in hero
const typingTarget = document.getElementById("typing-text");
const roles = ["Laravel Developer", "PHP Backend Engineer", "Full-Stack Builder"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimer = null;

const TYPE_SPEED = 95;
const DELETE_SPEED = 55;
const HOLD_DELAY = 1400;
const NEXT_WORD_DELAY = 350;

function typeRole() {
  if (!typingTarget) return;

  const currentRole = roles[roleIndex];

  if (isDeleting) {
    charIndex = Math.max(0, charIndex - 1);
  } else {
    charIndex = Math.min(currentRole.length, charIndex + 1);
  }

  typingTarget.textContent = currentRole.slice(0, charIndex);

  let delay = isDeleting ? DELETE_SPEED : TYPE_SPEED;

  if (!isDeleting && charIndex === currentRole.length) {
    isDeleting = true;
    delay = HOLD_DELAY;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = NEXT_WORD_DELAY;
  }

  clearTimeout(typingTimer);
  typingTimer = setTimeout(typeRole, delay);
}

// Gallery slider, thumbnails, autoplay, and lightbox
// Update filenames below if you rename files in ./images/
const galleryItems = [
  { src: "./images/dashboard.png", title: "Dashboard Design" },
  { src: "./images/logo-employ.jpeg", title: "Project Logo" },
  { src: "./images/Screenshot_20260722_154233%20(1).jpg", title: "Web Application" },
  { src: "./images/Screenshot_20260729_104632%20(1).jpg", title: "Development Project" },
  { src: "./images/Screenshot_20260722_154247.jpg", title: "Project Interface" },
  { src: "./images/events.png", title: "Laravel Queues Visual Notes" },
];

const mainImage = document.getElementById("mainGalleryImage");
const imageNumber = document.getElementById("imageNumber");
const imageTitle = document.getElementById("imageTitle");
const prevBtn = document.getElementById("prevGallery");
const nextBtn = document.getElementById("nextGallery");
const playBtn = document.getElementById("playButton");
const fullViewBtn = document.getElementById("fullViewButton");
const thumbs = document.querySelectorAll("#galleryThumbnails .thumb");

const lightbox = document.getElementById("galleryLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightboxBtn = document.getElementById("closeGallery");
const lightboxPrevBtn = document.getElementById("lightboxPrev");
const lightboxNextBtn = document.getElementById("lightboxNext");
const posterLightboxTriggers = document.querySelectorAll(".open-airline-lightbox");

let currentIndex = 0;
let isPlaying = true;
let isCustomLightboxImage = false;
let wasPlayingBeforeLightbox = false;
let wasPlayingBeforeTabHidden = false;
let slideTimer = null;
let swapTimer = null;

function renderGallery(index) {
  currentIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentIndex];

  if (mainImage) {
    clearTimeout(swapTimer);
    mainImage.classList.add("changing");
    swapTimer = setTimeout(() => {
      mainImage.src = item.src;
      mainImage.alt = item.title;
      mainImage.classList.remove("changing");
    }, 180);
  }

  if (imageNumber) {
    const currentStr = String(currentIndex + 1).padStart(2, "0");
    const totalStr = String(galleryItems.length).padStart(2, "0");
    imageNumber.textContent = `${currentStr} / ${totalStr}`;
  }

  if (imageTitle) {
    imageTitle.textContent = item.title;
  }

  if (lightboxImage && lightbox?.classList.contains("open") && !isCustomLightboxImage) {
    lightboxImage.src = item.src;
    lightboxImage.alt = item.title;
  }

  thumbs.forEach((thumb, idx) => {
    thumb.classList.toggle("active", idx === currentIndex);
    const thumbImg = thumb.querySelector("img");
    if (thumbImg && galleryItems[idx]) {
      thumbImg.src = galleryItems[idx].src;
      thumbImg.alt = galleryItems[idx].title;
    }
  });
}

function startAutoplay() {
  stopAutoplay();
  isPlaying = true;
  if (playBtn) playBtn.textContent = "⏸ Pause";
  slideTimer = setInterval(() => {
    renderGallery(currentIndex + 1);
  }, 4000);
}

function stopAutoplay() {
  if (slideTimer) {
    clearInterval(slideTimer);
    slideTimer = null;
  }
  isPlaying = false;
  if (playBtn) playBtn.textContent = "▶ Play";
}

prevBtn?.addEventListener("click", () => {
  renderGallery(currentIndex - 1);
  if (isPlaying) startAutoplay();
});

nextBtn?.addEventListener("click", () => {
  renderGallery(currentIndex + 1);
  if (isPlaying) startAutoplay();
});

playBtn?.addEventListener("click", () => {
  if (isPlaying) {
    stopAutoplay();
  } else {
    startAutoplay();
  }
});

thumbs.forEach((thumb, idx) => {
  thumb.addEventListener("click", () => {
    renderGallery(idx);
    if (isPlaying) startAutoplay();
  });
});

function openLightbox(customSrc, customAlt) {
  if (!lightbox || !lightboxImage) return;
  const item = galleryItems[currentIndex];
  isCustomLightboxImage = Boolean(customSrc);
  lightboxImage.src = customSrc || item.src;
  lightboxImage.alt = customAlt || item.title;

  if (lightboxPrevBtn) {
    lightboxPrevBtn.style.display = isCustomLightboxImage ? "none" : "";
  }
  if (lightboxNextBtn) {
    lightboxNextBtn.style.display = isCustomLightboxImage ? "none" : "";
  }

  lightbox.classList.add("open");
  wasPlayingBeforeLightbox = isPlaying;
  stopAutoplay();
}

function closeLightbox() {
  if (!lightbox?.classList.contains("open")) return;
  lightbox.classList.remove("open");
  isCustomLightboxImage = false;
  if (wasPlayingBeforeLightbox) {
    startAutoplay();
  }
}

fullViewBtn?.addEventListener("click", () => openLightbox());
closeLightboxBtn?.addEventListener("click", closeLightbox);

posterLightboxTriggers.forEach((img) => {
  img.addEventListener("click", () => {
    openLightbox(img.getAttribute("src"), img.getAttribute("alt"));
  });
});

lightboxPrevBtn?.addEventListener("click", () => {
  if (!isCustomLightboxImage) {
    renderGallery(currentIndex - 1);
  }
});

lightboxNextBtn?.addEventListener("click", () => {
  if (!isCustomLightboxImage) {
    renderGallery(currentIndex + 1);
  }
});

lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (e) => {
  if (!lightbox?.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (!isCustomLightboxImage && e.key === "ArrowLeft") renderGallery(currentIndex - 1);
  if (!isCustomLightboxImage && e.key === "ArrowRight") renderGallery(currentIndex + 1);
});

// Pause gallery autoplay when browser tab is hidden
document.addEventListener("visibilitychange", () => {
  if (lightbox?.classList.contains("open")) return;
  if (document.hidden) {
    wasPlayingBeforeTabHidden = isPlaying;
    stopAutoplay();
  } else if (wasPlayingBeforeTabHidden) {
    startAutoplay();
  }
});

// Active section highlight in navbar
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
const trackedSections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateActiveNavLink() {
  const scrollPos = window.scrollY + 130;
  let currentId = "";

  trackedSections.forEach((sec) => {
    if (sec.offsetTop <= scrollPos) {
      currentId = sec.id;
    }
  });

  navLinks.forEach((link) => {
    const targetId = link.getAttribute("href").slice(1);
    link.classList.toggle("is-active", targetId === currentId);
  });
}

// Top scroll progress bar
const scrollProgress = document.getElementById("scrollProgress");
function updateScrollProgress() {
  if (!scrollProgress) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

window.addEventListener("scroll", () => {
  updateScrollProgress();
  updateActiveNavLink();
}, { passive: true });
window.addEventListener("resize", updateScrollProgress, { passive: true });

// Spotlight cursor glow on cards
document.querySelectorAll(".proj-card, .panel").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const splashScreen = document.getElementById("splashScreen");
  if (splashScreen) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadyShown = false;
    try {
      alreadyShown = Boolean(sessionStorage.getItem("ninaSplashShown"));
    } catch (err) {
      alreadyShown = false;
    }

    if (prefersReduced || alreadyShown) {
      splashScreen.classList.add("is-hidden");
    } else {
      try {
        sessionStorage.setItem("ninaSplashShown", "true");
      } catch (err) {
        // Ignore storage errors in restricted browsing modes
      }
      setTimeout(() => {
        splashScreen.classList.add("is-hidden");
      }, 850);
    }
  }

  typeRole();
  renderGallery(0);
  startAutoplay();
  updateScrollProgress();
  updateActiveNavLink();
});
