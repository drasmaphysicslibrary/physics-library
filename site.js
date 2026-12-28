(() => {
  const STORAGE_KEY = "asma_physics_library_downloads_v1";

  // Set starting numbers here if you want a baseline count
  const INITIAL_COUNTS = {
    android: 0,
    windows: 0
  };

  function loadCounts() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        android: Number.isFinite(Number(saved.android)) ? Number(saved.android) : INITIAL_COUNTS.android,
        windows: Number.isFinite(Number(saved.windows)) ? Number(saved.windows) : INITIAL_COUNTS.windows
      };
    } catch {
      return { ...INITIAL_COUNTS };
    }
  }

  function saveCounts(counts) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
    } catch {
      // Ignore storage restrictions
    }
  }

  function formatLabel(n) {
    const count = Math.max(0, Number(n) || 0);
    return `${count.toLocaleString()} ${count === 1 ? "download" : "downloads"}`;
  }

  function updateDisplay(counts) {
    document.querySelectorAll("[data-count-for]").forEach((el) => {
      const app = el.getAttribute("data-count-for");
      if (app && app in counts) {
        el.textContent = formatLabel(counts[app]);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const counts = loadCounts();
    updateDisplay(counts);

    document.querySelectorAll("[data-app]").forEach((link) => {
      link.addEventListener("click", () => {
        const app = link.getAttribute("data-app");
        if (!app || !(app in counts)) return;

        counts[app] += 1;
        saveCounts(counts);
        updateDisplay(counts);
      });
    });
  });
})();
