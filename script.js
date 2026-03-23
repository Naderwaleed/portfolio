const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const smoothScrollTo = (target) => {
  const section = document.querySelector(target);
  if (!section) return;
  section.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
};

const initStarsCanvas = () => {
  const canvas = document.getElementById("starsCanvas");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  let width = 0;
  let height = 0;
  const starCount = prefersReducedMotion ? 150 : 280;
  const stars = [];

  const makeStar = () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.6 + 0.3,
    alpha: Math.random() * 0.65 + 0.2,
    speed: Math.random() * 0.18 + 0.04,
  });

  const resetCanvas = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    stars.length = 0;
    for (let index = 0; index < starCount; index += 1) {
      stars.push(makeStar());
    }
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);

    stars.forEach((star) => {
      context.beginPath();
      context.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
      context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      context.fill();

      star.y += star.speed;
      if (star.y > height + 2) {
        star.y = -4;
        star.x = Math.random() * width;
      }
    });

    if (!prefersReducedMotion) {
      window.requestAnimationFrame(draw);
    }
  };

  resetCanvas();
  draw();
  window.addEventListener(
    "resize",
    () => {
      resetCanvas();
      if (prefersReducedMotion) draw();
    },
    { passive: true }
  );
};

const initSmoothLinks = () => {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = link.getAttribute("href");
      if (!target || target === "#") return;
      event.preventDefault();
      smoothScrollTo(target);
    });
  });
};

const initNavToggle = () => {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
};

const initReveal = () => {
  const items = document.querySelectorAll(".reveal-top, .reveal-left, .reveal-right, .reveal-bottom");
  if (!items.length) return;

  if (prefersReducedMotion) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -10% 0px" }
  );

  items.forEach((item) => observer.observe(item));
};

const initActiveNav = () => {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-link");
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const current = `#${entry.target.id}`;
        links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === current));
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => observer.observe(section));
};

const initBackToTop = () => {
  const button = document.getElementById("backToTop");
  if (!button) return;

  const sync = () => {
    button.classList.toggle("visible", window.scrollY > 500);
  };

  sync();
  button.addEventListener("click", () => smoothScrollTo("#home"));
  window.addEventListener("scroll", sync, { passive: true });
};

const initContactForm = () => {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form || !(form instanceof HTMLFormElement) || !status) return;

  const whatsappNumber = "201287711694";

  const getFieldValue = (id) => document.getElementById(id)?.value.trim() || "";

  const buildMessage = () =>
    [
      `Name: ${getFieldValue("contactName") || "-"}`,
      `Email: ${getFieldValue("contactEmail") || "-"}`,
      `Project: ${getFieldValue("contactProject") || "-"}`,
      `Message: ${getFieldValue("contactMessage") || "-"}`,
    ].join("\n");

  form.querySelectorAll("[data-send]").forEach((button) => {
    button.addEventListener("click", () => {
      const message = encodeURIComponent(buildMessage());
      window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank", "noopener");
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "Sending...";
    status.classList.remove("error");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("Form request failed");
      }

      form.reset();
      status.textContent = "Message sent successfully. I will get back to you soon.";
    } catch (error) {
      status.textContent = "Something went wrong. Please try again or send via WhatsApp.";
      status.classList.add("error");
    }
  });
};

const initYear = () => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
};

document.addEventListener("DOMContentLoaded", () => {
  initStarsCanvas();
  initSmoothLinks();
  initNavToggle();
  initReveal();
  initActiveNav();
  initBackToTop();
  initContactForm();
  initYear();
});
