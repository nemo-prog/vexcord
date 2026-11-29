(() => {
  "use strict";

  const THEMES = [
    { name: "Тёмный", from: "#e2e8f0", to: "#64748b" },
    { name: "Красный", from: "#ff2a4b", to: "#1c080d" },
    { name: "Стекло", from: "#60a5fa", to: "#f472b6" },
    { name: "Зелёный", from: "#1ed760", to: "#091f17" },
    { name: "Кислотный лайм", from: "#a3e635", to: "#141c0c" },
    { name: "Неоновый закат", from: "#fb923c", to: "#260d1f" },
    { name: "Ледяной циан", from: "#38bdf8", to: "#0c2233" },
    { name: "Аметист", from: "#c084fc", to: "#1e0b36" },
  ];

  const grid = document.getElementById("theme-grid");
  if (grid) {
    for (const theme of THEMES) {
      const tile = document.createElement("div");
      tile.className = "theme";
      const preview = document.createElement("div");
      preview.className = "theme-preview";
      preview.style.background = `linear-gradient(135deg, ${theme.from}, ${theme.to})`;
      const name = document.createElement("div");
      name.className = "theme-name";
      name.textContent = theme.name;
      tile.append(preview, name);
      grid.append(tile);
    }
  }

  const version = "1.3.14";
  for (const id of ["version", "footer-version"]) {
    const node = document.getElementById(id);
    if (node) node.textContent = id === "version" ? `v${version}` : version;
  }

  const status = document.getElementById("copy-status");
  for (const button of document.querySelectorAll("[data-copy]")) {
    button.addEventListener("click", async () => {
      const value = button.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(value);
        if (status) status.textContent = `Скопировано: ${value}`;
      } catch (_error) {
        if (status) status.textContent = value;
      }
    });
  }
})();
