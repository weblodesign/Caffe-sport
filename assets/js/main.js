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

  // Lightbox za galeriju (otvara se klikom na karticu ili naslov)
  const lightbox = document.getElementById("menuLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxTag = document.getElementById("lightboxTag");
  const lightboxClose = document.getElementById("lightboxClose");

  if (lightbox && lightboxImg && lightboxTitle && foodCards.length) {
    const closeLightbox = () => {
      lightbox.hidden = true;
      lightboxImg.src = "";
      lightboxImg.alt = "";
      lightboxTitle.textContent = "";
      if (lightboxTag) lightboxTag.textContent = "";
    };

    foodCards.forEach((card) => {
      card.addEventListener("click", () => {
        const imgEl = card.querySelector("img");
        const src = card.dataset.src || imgEl?.getAttribute("src") || "";
        const title =
          card.dataset.title ||
          card.querySelector(".food-card__title")?.textContent?.trim() ||
          imgEl?.getAttribute("alt") ||
          "";
        const meta =
          card.dataset.meta ||
          card.querySelector(".food-card__tag")?.textContent?.trim() ||
          "";

        lightboxImg.src = src;
        lightboxImg.alt = title;
        lightboxTitle.textContent = title;
        if (lightboxTag) {
          lightboxTag.textContent = meta;
          lightboxTag.hidden = !meta;
        }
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