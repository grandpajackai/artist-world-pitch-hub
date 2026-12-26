(() => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const counter = document.getElementById("bar-counter");
  const progress = document.getElementById("bar-progress");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnOverview = document.getElementById("btn-overview");
  const btnOverviewClose = document.getElementById("btn-overview-close");
  const drawer = document.getElementById("overview-drawer");
  const overviewList = document.getElementById("overview-list");

  const total = slides.length;
  let current = 0;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function renderOverview() {
    if (!overviewList) return;
    overviewList.innerHTML = "";
    slides.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "overview-item" + (i === current ? " is-current" : "");
      btn.innerHTML = '<span class="o-num">' + pad(i + 1) + '</span><span class="o-title">' + (s.dataset.title || "Slide " + (i + 1)) + "</span>";
      btn.addEventListener("click", () => {
        goTo(i);
        closeOverview();
      });
      overviewList.appendChild(btn);
    });
  }

  function goTo(index, updateHash = true) {
    current = Math.max(0, Math.min(total - 1, index));
    slides.forEach((s, i) => s.classList.toggle("is-active", i === current));
    if (counter) counter.textContent = pad(current + 1) + " / " + pad(total);
    if (progress) progress.style.width = ((current + 1) / total) * 100 + "%";
    if (updateHash) {
      history.replaceState(null, "", "#slide-" + (current + 1));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    renderOverview();
  }

  function openOverview() {
    if (!drawer) return;
    renderOverview();
    drawer.hidden = false;
  }

  function closeOverview() {
    if (!drawer) return;
    drawer.hidden = true;
  }

  function initFromHash() {
    const m = window.location.hash.match(/^#slide-(\d+)$/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n >= 1 && n <= total) {
        goTo(n - 1, false);
        return;
      }
    }
    goTo(0, false);
  }

  btnPrev?.addEventListener("click", () => goTo(current - 1));
  btnNext?.addEventListener("click", () => goTo(current + 1));
  btnOverview?.addEventListener("click", openOverview);
  btnOverviewClose?.addEventListener("click", closeOverview);

  window.addEventListener("keydown", (e) => {
    if (!drawer.hidden) {
      if (e.key === "Escape") closeOverview();
      return;
    }
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(total - 1);
    } else if (e.key === "Escape") {
      openOverview();
    }
  });

  // Touch swipe on mobile
  let touchX = null;
  let touchY = null;
  window.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener("touchend", (e) => {
    if (touchX === null || touchY === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    touchX = null;
    touchY = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goTo(current + 1);
      else goTo(current - 1);
    }
  }, { passive: true });

  window.addEventListener("hashchange", initFromHash);
  initFromHash();
})();
