document.addEventListener("DOMContentLoaded", () => {
  // Mobilni meni
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");

  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Video kontrole (play/pause i mute/unmute)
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

  // Filter galerije u meni.html
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const foodCards = document.querySelectorAll(".food-card[data-cat]");

  if (filterButtons.length && foodCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

        foodCards.forEach((card) => {
          const match = filter === "all" || card.dataset.cat === filter;
          card.hidden = !match;
        });
      });
    });
  }

  // Lightbox za galeriju
  const lightbox = document.getElementById("menuLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  if (lightbox && lightboxImg && lightboxCaption && foodCards.length) {
    const closeLightbox = () => {
      lightbox.hidden = true;
      lightboxImg.src = "";
      lightboxCaption.textContent = "";
    };

    foodCards.forEach((card) => {
      card.addEventListener("click", () => {
        const src = card.dataset.src || card.querySelector("img")?.getAttribute("src") || "";
        const caption = card.dataset.caption || card.querySelector("img")?.getAttribute("alt") || "";
        lightboxImg.src = src;
        lightboxImg.alt = caption;
        lightboxCaption.textContent = caption;
        lightbox.hidden = false;
      });
    });

    lightboxClose?.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  // Forma za upit na kontakt.html
  const form = document.getElementById("inquiryForm");
  const status = document.getElementById("formStatus");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.textContent = "Upit je pripremljen. Za brzu rezervaciju pozovite +381 65 966 2616.";
      form.reset();
    });
  }

  // SR / EN preklopnik (vizuelno stanje dugmadi)
  const btnSr = document.getElementById("btnSr");
  const btnEn = document.getElementById("btnEn");
  if (btnSr && btnEn) {
    const setLang = (lang) => {
      document.documentElement.lang = lang;
      btnSr.setAttribute("aria-pressed", String(lang === "sr"));
      btnEn.setAttribute("aria-pressed", String(lang === "en"));
    };
    btnSr.addEventListener("click", () => setLang("sr"));
    btnEn.addEventListener("click", () => setLang("en"));
  }
});