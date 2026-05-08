const storageKey = "pixelcraft-theme";
const toggleButton = document.querySelector(".theme-toggle");
const clickableIcons = document.querySelectorAll(".icon-interactive");
const revealItems = document.querySelectorAll(".reveal");
const reviewSlider = document.querySelector("[data-review-slider]");
const contactForm = document.querySelector("#contactForm");
const phoneCard = document.querySelector("#phoneCard");
const footerPhoneButton = document.querySelector("#footerPhoneButton");
const popupOverlay = document.querySelector("#contactPopupOverlay");
const popupCloseButton = document.querySelector("#popupCloseButton");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

function sendToWhatsApp(event) {
  event?.preventDefault();

  const name = document.querySelector("#contactName")?.value.trim() ?? "";
  const email = document.querySelector("#contactEmail")?.value.trim() ?? "";
  const message = document.querySelector("#contactMessage")?.value.trim() ?? "";

  if (!name || !email || !message) {
    window.alert("Please fill all fields");
    return;
  }

  const whatsappMessage = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;
  const encodedMessage = encodeURIComponent(whatsappMessage);
  window.open(`https://wa.me/918610080850?text=${encodedMessage}`, "_blank", "noopener,noreferrer");
}

function openPopup() {
  popupOverlay?.classList.add("is-open");
  popupOverlay?.setAttribute("aria-hidden", "false");
}

function closePopup() {
  popupOverlay?.classList.remove("is-open");
  popupOverlay?.setAttribute("aria-hidden", "true");
}

const applyTheme = (theme) => {
  document.body.classList.toggle("dark-theme", theme === "dark");
};

const savedTheme = localStorage.getItem(storageKey) || "light";
applyTheme(savedTheme);

toggleButton?.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem(storageKey, nextTheme);
});

clickableIcons.forEach((element) => {
  element.addEventListener("click", () => {
    element.classList.add("is-clicked");
    window.setTimeout(() => element.classList.remove("is-clicked"), 280);
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

contactForm?.addEventListener("submit", sendToWhatsApp);
phoneCard?.addEventListener("click", openPopup);
footerPhoneButton?.addEventListener("click", openPopup);
popupCloseButton?.addEventListener("click", closePopup);

popupOverlay?.addEventListener("click", (event) => {
  if (event.target === popupOverlay) {
    closePopup();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePopup();
  }
});

if (reviewSlider) {
  const reviewSlides = Array.from(reviewSlider.querySelectorAll("[data-review-slide]"));
  const prevButton = document.querySelector("[data-review-prev]");
  const nextButton = document.querySelector("[data-review-next]");
  const dotsContainer = document.querySelector("[data-review-dots]");
  let activeReviewIndex = 0;
  let autoplayTimer;

  const buildDots = () => {
    reviewSlides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "review-dot";
      dot.setAttribute("aria-label", `Go to review ${index + 1}`);
      dot.addEventListener("click", () => {
        setActiveReview(index);
        restartAutoplay();
      });
      dotsContainer?.appendChild(dot);
    });
  };

  const updateDots = () => {
    const dots = dotsContainer?.querySelectorAll(".review-dot") ?? [];
    dots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === activeReviewIndex);
    });
  };

  const setActiveReview = (index) => {
    activeReviewIndex = (index + reviewSlides.length) % reviewSlides.length;
    reviewSlides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === activeReviewIndex);
    });
    updateDots();
  };

  const nextReview = () => {
    setActiveReview(activeReviewIndex + 1);
  };

  const previousReview = () => {
    setActiveReview(activeReviewIndex - 1);
  };

  const startAutoplay = () => {
    autoplayTimer = window.setInterval(nextReview, 4200);
  };

  const restartAutoplay = () => {
    window.clearInterval(autoplayTimer);
    startAutoplay();
  };

  buildDots();
  setActiveReview(0);
  startAutoplay();

  nextButton?.addEventListener("click", () => {
    nextReview();
    restartAutoplay();
  });

  prevButton?.addEventListener("click", () => {
    previousReview();
    restartAutoplay();
  });
}

window.addEventListener("load", () => {
  revealItems.forEach((item, index) => {
    window.setTimeout(() => item.classList.add("is-visible"), 90 * (index + 1));
  });
});

navToggle?.addEventListener("click", () => {
  const isOpen = navToggle.classList.toggle("is-open");
  siteNav?.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle?.classList.remove("is-open");
    siteNav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});


