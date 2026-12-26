(() => {
  const masthead = document.getElementById("masthead");
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const plates = Array.from(document.querySelectorAll(".hero-plate"));
  const buttons = Array.from(document.querySelectorAll(".hero-switch-btn"));

  let current = 0;
  let timer = null;

  function setPlate(index) {
    current = index % plates.length;
    plates.forEach((p, i) => p.classList.toggle("is-active", i === current));
    buttons.forEach((b, i) => {
      const active = i === current;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function startCycle() {
    clearInterval(timer);
    timer = setInterval(() => setPlate(current + 1), 6500);
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.switch || 0);
      setPlate(idx);
      startCycle();
    });
  });

  if (plates.length > 1) startCycle();

  function onScroll() {
    if (!masthead) return;
    masthead.classList.toggle("is-scrolled", window.scrollY > 36);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.textContent = open ? "Close" : "Menu";
    });
    siteNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.textContent = "Menu";
      });
    });
  }
})();
