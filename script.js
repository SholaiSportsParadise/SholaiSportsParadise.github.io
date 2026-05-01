const body = document.body;
const navToggle = document.querySelector(".nav-toggle");
const navPanel = document.querySelector(".nav-panel");
const navLinks = document.querySelectorAll(".nav-links a");
const themeToggle = document.querySelector(".theme-toggle");
const bookingForm = document.getElementById("booking-form");
const successMessage = document.getElementById("form-success");
const yearTarget = document.getElementById("year");
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const revealElements = document.querySelectorAll(".reveal");

const THEME_KEY = "sholay-escape-theme";
let storedTheme = null;

try {
  storedTheme = localStorage.getItem(THEME_KEY);
} catch (error) {
  storedTheme = null;
}

function applyTheme(theme) {
  const darkMode = theme === "dark";
  body.classList.toggle("dark-mode", darkMode);
}

function closeMenu() {
  navPanel?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
}

function openLightbox(src, altText, caption) {
  if (!lightbox || !lightboxImage || !lightboxCaption) {
    return;
  }

  lightboxImage.src = src;
  lightboxImage.alt = altText;
  lightboxCaption.textContent = caption;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox || !lightboxImage) {
    return;
  }

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  lightboxCaption.textContent = "";
  body.style.overflow = "";
}

if (storedTheme) {
  applyTheme(storedTheme);
} else {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(prefersDark ? "dark" : "light");
}

themeToggle?.addEventListener("click", () => {
  const nextTheme = body.classList.contains("dark-mode") ? "light" : "dark";
  try {
    localStorage.setItem(THEME_KEY, nextTheme);
  } catch (error) {
    // Ignore storage failures and still apply the selected theme for this session.
  }
  applyTheme(nextTheme);
});

navToggle?.addEventListener("click", () => {
  const isOpen = navPanel?.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const source = item.dataset.lightboxSrc;
    const caption = item.dataset.lightboxTitle || "";
    const image = item.querySelector("img");

    if (!source || !image) {
      return;
    }

    openLightbox(source, image.alt, caption);
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    closeMenu();
  }
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
    }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(bookingForm);
  const name = formData.get("name")?.toString().trim() || "Guest";
  const experience = formData.get("experience")?.toString().trim() || "your selected plan";
  const date = formData.get("date")?.toString().trim() || "your chosen date";

  successMessage.textContent = `Thanks, ${name}. Your request for ${experience} on ${date} is ready. Reach out on WhatsApp or phone to confirm the slot.`;
  bookingForm.reset();
});

if (yearTarget) {
  yearTarget.textContent = String(new Date().getFullYear());
}
