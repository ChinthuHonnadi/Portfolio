const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector("[data-nav-panel]");
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
const magneticItems = document.querySelectorAll(".magnetic");
const hoverItems = document.querySelectorAll(".hov, a, button");
const revealItems = document.querySelectorAll(".reveal");

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

menuToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("menu-open");
  header.classList.toggle("menu-active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navPanel.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    document.body.classList.remove("menu-open");
    header.classList.remove("menu-active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
);

revealItems.forEach((item, index) => {
  if (!item.style.transitionDelay && item.parentElement?.classList.contains("service-list")) {
    item.style.transitionDelay = `${index * 0.08}s`;
  }
  revealObserver.observe(item);
});

if (window.matchMedia("(pointer: fine)").matches) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener(
    "mousemove",
    (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursorDot.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
    },
    { passive: true }
  );

  const renderCursor = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    cursorRing.style.transform = `translate3d(${ringX - 20}px, ${ringY - 20}px, 0)`;
    requestAnimationFrame(renderCursor);
  };

  renderCursor();

  hoverItems.forEach((item) => {
    item.addEventListener("mouseenter", () => cursorRing.classList.add("is-hovering"));
    item.addEventListener("mouseleave", () => cursorRing.classList.remove("is-hovering"));
  });

  magneticItems.forEach((item) => {
    item.addEventListener("mousemove", (event) => {
      const rect = item.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      const strength = item.classList.contains("work-media") ? 0.05 : 0.18;
      const moveX = Math.max(Math.min(relX * strength, 15), -15);
      const moveY = Math.max(Math.min(relY * strength, 15), -15);
      item.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
    });

    item.addEventListener("mouseleave", () => {
      item.style.transform = "";
    });
  });
}
