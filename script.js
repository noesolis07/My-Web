"use strict";

const DESKTOP_BREAKPOINT = 768;
const COPY_RESET_MS = 2400;

function initHeaderScroll() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

function initMobileMenu() {
  const toggleBtn = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (!toggleBtn || !navMenu) return;

  const setOpen = (isOpen) => {
    navMenu.classList.toggle("is-open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!isExpanded);
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > DESKTOP_BREAKPOINT) setOpen(false);
  });
}

function initProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  const emptyState = document.getElementById("empty-state");
  if (!filterButtons.length || !cards.length) return;

  const applyFilter = (selected) => {
    let visibleCount = 0;

    cards.forEach((card) => {
      // Se separa por espacios para soportar proyectos en más de una categoría.
      const categories = (card.dataset.category || "").split(/\s+/).filter(Boolean);
      const isMatch = selected === "all" || categories.includes(selected);
      card.classList.toggle("is-hidden", !isMatch);
      if (isMatch) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      applyFilter(selected);
    });
  });
}

function initActiveSectionObserver() {
  const sections = document.querySelectorAll(".section-observe[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) {
    return;
  }

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      // Franja central superior para que el cambio coincida con la lectura bajo la navbar fija.
      rootMargin: "-30% 0px -55% 0px",
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));

  const lastSection = sections[sections.length - 1];
  window.addEventListener(
    "scroll",
    () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveLink(lastSection.id);
      }
    },
    { passive: true }
  );
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Fallback para vistas previas locales sin HTTPS (p. ej. file://).
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(helper);

  if (!copied) {
    throw new Error("No se pudo acceder al portapapeles.");
  }
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const label = document.getElementById("copy-email-label");
  const feedback = document.getElementById("copy-feedback");
  if (!copyBtn || !label || !feedback) return;

  let resetTimer = null;

  const scheduleReset = () => {
    if (resetTimer) window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      label.textContent = "Copiar correo";
      feedback.textContent = "";
    }, COPY_RESET_MS);
  };

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "";
    if (!email) return;

    try {
      await copyTextToClipboard(email);
      label.textContent = "¡Copiado!";
      feedback.textContent = `Correo copiado: ${email}`;
    } catch (error) {
      console.error("Error al copiar el correo:", error);
      label.textContent = "Error al copiar";
      feedback.textContent = "Copia el correo manualmente o usa Enviar correo.";
    } finally {
      scheduleReset();
    }
  });
}

function initScrollReveal() {
  const sections = document.querySelectorAll("main .section");
  const cards = document.querySelectorAll(
    ".project-card, .about-card, .stack-card, .credential-card, .lab-panel, .contact-card"
  );
  const allTargets = [...sections, ...cards];
  if (!allTargets.length) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    allTargets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  sections.forEach((section) => section.classList.add("reveal-section"));
  cards.forEach((card) => card.classList.add("reveal"));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -36px 0px",
    }
  );

  allTargets.forEach((el) => revealObserver.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initMobileMenu();
  initProjectFilters();
  initActiveSectionObserver();
  initScrollReveal();
  initCopyEmail();
});
