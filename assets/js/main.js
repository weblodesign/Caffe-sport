const TRANSLATIONS = {
  sr: {
    meta_title_menu: "Meni — Sport Caffe & Restaurant",
    nav_home: "Početna",
    nav_about: "O nama",
    nav_menu: "Meni",
    nav_gallery: "Galerija",
    nav_video: "Video",
    nav_contact: "Kontakt",
    footer_desc: "Promenada, Vrnjačka Banja • Pet-friendly • Sportske projekcije",
    menu_eyebrow: "Sport Caffe & Restaurant",
    menu_title: "Meni / Ponuda",
    menu_subtitle: "Filtriraj kategorije menija, a ispod su razdvojene galerija i video snimci.",
    menu_groups_eyebrow: "Kategorije",
    gallery_eyebrow: "Ponuda na tanjiru",
    gallery_title: "Galerija hrane i pića",
    filter_all: "Sve",
    filter_sendvici: "Sendviči i salate",
    filter_prilozi: "Prilozi",
    cat_glavna: "Glavna jela",
    cat_rostilj: "Roštilj i doručak",
    cat_pohovana: "Pohovana jela",
    cat_drinks: "Piće",
    item_bareno: "Bareno meso sa pečurkama i pomfritom",
    item_belo: "Belo meso u belom sosu",
    item_karadjordjeva: "Karađorđeva šnicla",
    item_cevapi: "Ćevapi, kobasice i kafa — kombinovani obrok",
    item_kobasice: "Roštiljske kobasice",
    item_poh_pekarski: "Pohovana piletina sa pekarskim krompirom",
    item_poh_pomfrit: "Pohovana piletina sa pomfritom",
    item_poh_tortilja: "Pohovana piletina u debeloj tortilji",
    item_poh_kackavalj: "Pohovani kačkavalj",
    item_klub: "Klub sendviči",
    item_salata: "Salata sa kobasicama, sendvičima i kačkavaljem",
    item_pekarski: "Pekarski krompir",
    item_pivo: "Točeno pivo",
    item_kafa: "Kafa",
    item_sok: "Sok od maline",
    desc_bareno: "Sočno meso, pečurke i hrskavi pomfrit.",
    desc_belo: "Kremasti sos i mekani komadi piletine.",
    desc_karadjordjeva: "Tradicionalni specijalitet uz pekarski krompir.",
    desc_cevapi: "Kombinovani obrok sa roštilja i jutarnja kafa.",
    desc_kobasice: "Pečene na žaru, idealne uz utakmicu.",
    desc_poh_pekarski: "Zlatna korica i domaći pekarski krompir.",
    desc_poh_pomfrit: "Hrskavi file uz klasični pomfrit.",
    desc_poh_tortilja: "Bogato punjena tortilja za brz i sit obrok.",
    desc_poh_kackavalj: "Topljeni sir u hrskavom pohu.",
    desc_klub: "Tostirani slojevi, sveže povrće i prilog.",
    desc_salata: "Bogata plata za deljenje u društvu.",
    desc_pekarski: "Zapečeni krompir sa začinskim biljem.",
    desc_pivo: "Hladno točeno pivo za opušteno druženje.",
    desc_kafa: "Jutarnja ili popodnevna kafa na Promenadi.",
    desc_sok: "Voćno osveženje tokom celog dana."
  },
  en: {
    meta_title_menu: "Menu — Sport Caffe & Restaurant",
    nav_home: "Home",
    nav_about: "About",
    nav_menu: "Menu",
    nav_gallery: "Gallery",
    nav_video: "Video",
    nav_contact: "Contact",
    footer_desc: "Promenade, Vrnjačka Banja • Pet-friendly • Live screenings",
    menu_eyebrow: "Sport Caffe & Restaurant",
    menu_title: "Menu / Offer",
    menu_subtitle: "Filter menu categories, with the gallery and video sections separated below.",
    menu_groups_eyebrow: "Categories",
    gallery_eyebrow: "On the plate",
    gallery_title: "Food & drink gallery",
    filter_all: "All",
    filter_sendvici: "Sandwiches & salads",
    filter_prilozi: "Sides",
    cat_glavna: "Main courses",
    cat_rostilj: "Grill & breakfast",
    cat_pohovana: "Breaded dishes",
    cat_drinks: "Drinks",
    item_bareno: "Boiled meat with mushrooms & fries",
    item_belo: "Chicken in white cream sauce",
    item_karadjordjeva: "Karađorđeva schnitzel",
    item_cevapi: "Ćevapi, sausages & coffee — combo meal",
    item_kobasice: "Grilled sausages",
    item_poh_pekarski: "Breaded chicken with baked potatoes",
    item_poh_pomfrit: "Breaded chicken with fries",
    item_poh_tortilja: "Breaded chicken in thick tortilla",
    item_poh_kackavalj: "Breaded cheese",
    item_klub: "Club sandwiches",
    item_salata: "Salad with sausages, sandwiches & cheese",
    item_pekarski: "Baked potatoes",
    item_pivo: "Draft beer",
    item_kafa: "Coffee",
    item_sok: "Raspberry juice",
    desc_bareno: "Tender meat, mushrooms, and crispy fries.",
    desc_belo: "Creamy sauce with juicy chicken cuts.",
    desc_karadjordjeva: "Classic specialty served with baked potatoes.",
    desc_cevapi: "Grill combo meal with morning coffee.",
    desc_kobasice: "Chargrilled sausages, great for match nights.",
    desc_poh_pekarski: "Golden crust with homestyle baked potatoes.",
    desc_poh_pomfrit: "Crispy fillet with classic fries.",
    desc_poh_tortilja: "Loaded tortilla wrap for a filling bite.",
    desc_poh_kackavalj: "Melted cheese in a crisp coating.",
    desc_klub: "Toasted layers, fresh greens, and a side.",
    desc_salata: "Generous platter made for sharing.",
    desc_pekarski: "Oven-baked potatoes with herbs.",
    desc_pivo: "Cold draft beer for relaxed hangouts.",
    desc_kafa: "Morning or afternoon coffee on the Promenade.",
    desc_sok: "Fruity refreshment all day long."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const btnSr = document.getElementById("btnSr");
  const btnEn = document.getElementById("btnEn");
  let currentLang = localStorage.getItem("sportcaffe_lang") || "sr";

  const applyLanguage = (lang) => {
    currentLang = TRANSLATIONS[lang] ? lang : "sr";
    localStorage.setItem("sportcaffe_lang", currentLang);
    document.documentElement.lang = currentLang;

    const dict = TRANSLATIONS[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    if (btnSr) btnSr.setAttribute("aria-pressed", String(currentLang === "sr"));
    if (btnEn) btnEn.setAttribute("aria-pressed", String(currentLang === "en"));
  };

  btnSr?.addEventListener("click", () => applyLanguage("sr"));
  btnEn?.addEventListener("click", () => applyLanguage("en"));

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

  document.querySelectorAll("[data-reel]").forEach((frame) => {
    const video = frame.querySelector("video");
    const playBtn = frame.querySelector("[data-toggle-play]");
    const muteBtn = frame.querySelector("[data-toggle-mute]");
    if (!video) return;

    playBtn?.addEventListener("click", () => {
      if (video.paused) {
        video.play().catch(() => {});
        playBtn.textContent = "❚❚";
      } else {
        video.pause();
        playBtn.textContent = "▶";
      }
    });

    muteBtn?.addEventListener("click", () => {
      video.muted = !video.muted;
      muteBtn.textContent = video.muted ? "🔇" : "🔊";
    });
  });

  const filterButtons = Array.from(document.querySelectorAll(".category-pill[data-menu-filter]"));
  const catalogCards = Array.from(document.querySelectorAll(".catalog-card[data-menu-cat]"));

  const applyFilter = (filter) => {
    const normalized = (filter || "all").trim();
    filterButtons.forEach((btn) => {
      const isActive = btn.dataset.menuFilter === normalized;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    catalogCards.forEach((card) => {
      const matches = normalized === "all" || card.dataset.menuCat === normalized;
      card.hidden = !matches;
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.menuFilter));
  });

  const lightbox = document.getElementById("menuLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxTag = document.getElementById("lightboxTag");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");

  const getItemData = (el) => {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.sr;
    const title = (el.dataset.titleKey && dict[el.dataset.titleKey]) || el.dataset.title || "";
    const meta = (el.dataset.metaKey && dict[el.dataset.metaKey]) || el.dataset.meta || "";
    const desc = (el.dataset.descKey && dict[el.dataset.descKey]) || "";
    const src = el.dataset.src || el.querySelector("img")?.getAttribute("src") || "";
    return { src, title, meta, desc };
  };

  const openLightbox = (data) => {
    if (!lightbox || !lightboxImg || !lightboxTitle || !data) return;
    lightboxImg.src = data.src;
    lightboxImg.alt = data.title;
    lightboxTitle.textContent = data.title;
    if (lightboxTag) {
      lightboxTag.textContent = data.meta;
      lightboxTag.hidden = !data.meta;
    }
    if (lightboxDesc) {
      lightboxDesc.textContent = data.desc;
      lightboxDesc.hidden = !data.desc;
    }
    lightbox.hidden = false;
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImg) {
      lightboxImg.src = "";
      lightboxImg.alt = "";
    }
  };

  document.querySelectorAll(".catalog-card, .gallery-tile").forEach((el) => {
    el.addEventListener("click", () => openLightbox(getItemData(el)));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  applyLanguage(currentLang);
  applyFilter("all");
});