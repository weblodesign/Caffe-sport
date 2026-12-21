document.addEventListener("DOMContentLoaded", () => {
  // Mobilni meni
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");

  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Video reels kontrole
  document.querySelectorAll("[data-reel]").forEach((frame) => {
    const video = frame.querySelector("video");
    const playBtn = frame.querySelector("[data-toggle-play]");
    const muteBtn = frame.querySelector("[data-toggle-mute]");
    if (!video) return;

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (video.paused) {
          video.play().catch(() => {});
          playBtn.textContent = "❚❚";
        } else {
          video.pause();
          playBtn.textContent = "▶";
        }
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        muteBtn.textContent = video.muted ? "🔇" : "🔊";
      });
    }
  });

  // Lightbox za meni i galeriju
  const lightbox = document.getElementById("menuLightbox");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTag = document.getElementById("lightboxTag");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  if (lightbox && lightboxImg && lightboxTitle) {
    document.querySelectorAll(".catalog-card, .gallery-tile").forEach((card) => {
      card.addEventListener("click", () => {
        const src = card.dataset.src || "";
        const title = card.dataset.title || "";
        const meta = card.dataset.meta || "";
        const desc = card.dataset.desc || "";

        lightboxImg.src = src;
        lightboxImg.alt = title;
        if (lightboxTag) lightboxTag.textContent = meta;
        lightboxTitle.textContent = title;
        if (lightboxDesc) lightboxDesc.textContent = desc;

        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  // Kontakt forma (lokalna potvrda)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formStatus.textContent = "Poruka je zabeležena. Za brzu rezervaciju piši nam i na Instagramu @sportcaffevb.";
      contactForm.reset();
    });
  }
});