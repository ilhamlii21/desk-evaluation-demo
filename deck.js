(function () {
  const TOTAL = 12;
  const page = parseInt(document.body.dataset.page || "1", 10);

  // Persistent timer across separate HTML files
  let start = parseInt(sessionStorage.getItem("deckStartTime") || "0", 10);
  if (!start) {
    start = Date.now();
    sessionStorage.setItem("deckStartTime", String(start));
  }

  const timerEl = document.getElementById("timerVal");
  function updateTimer() {
    if (!timerEl) return;
    const elapsed = Math.floor((Date.now() - start) / 1000);
    const m = String(Math.floor(elapsed / 60)).padStart(2, "0");
    const s = String(elapsed % 60).padStart(2, "0");
    timerEl.textContent = `${m}:${s}`;
  }
  updateTimer();
  setInterval(updateTimer, 1000);

  // Progress bar
  const fill = document.getElementById("progressFill");
  if (fill) {
    fill.style.width = `${(page / TOTAL) * 100}%`;
  }

  // Notes toggle
  const notesBtn = document.getElementById("notesBtn");
  const notesDrawer = document.getElementById("notesDrawer");
  function toggleNotes() {
    if (!notesDrawer) return;
    notesDrawer.classList.toggle("open");
    if (notesBtn) notesBtn.classList.toggle("active");
  }
  if (notesBtn) notesBtn.addEventListener("click", toggleNotes);

  // Fullscreen toggle
  const fsBtn = document.getElementById("fsBtn");
  function toggleFs() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }
  if (fsBtn) fsBtn.addEventListener("click", toggleFs);

  // Dock hide toggle
  const dock = document.getElementById("dock");
  const hideBtn = document.getElementById("hideDockBtn");
  function toggleDock() {
    if (dock) dock.classList.toggle("hidden");
  }
  if (hideBtn) hideBtn.addEventListener("click", toggleDock);

  // Navigation helpers
  function go(target) {
    if (target >= 1 && target <= TOTAL) {
      window.location.href = `halaman${target}.html`;
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
      e.preventDefault();
      go(page + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      go(page - 1);
    } else if (e.key.toLowerCase() === "n") {
      toggleNotes();
    } else if (e.key.toLowerCase() === "f") {
      toggleFs();
    } else if (e.key.toLowerCase() === "h") {
      toggleDock();
    }
  });
})();
