const STORAGE_KEY = "aero-dispatch-theme";
const MODES = ["light", "dark", "auto"];

function applyTheme(mode) {
  const root = document.documentElement;
  root.dataset.theme = mode;
}

function getStoredTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return MODES.includes(saved) ? saved : "light";
  } catch {
    return "light";
  }
}

function saveTheme(mode) {
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

function formatLabel(mode) {
  if (mode === "dark") return "Night Flight";
  if (mode === "auto") return "Auto Cabin";
  return "Poster Paper";
}

function mountAppBar() {
  let current = getStoredTheme();
  applyTheme(current);

  if (document.querySelector(".workshop-bar")) return;

  const isHub = document.body.dataset.hub === "true";
  const screenName = document.body.dataset.screen || "";

  const bar = document.createElement("nav");
  bar.className = "workshop-bar";
  bar.setAttribute("aria-label", "Aero Dispatch navigation");

  const left = document.createElement("div");
  left.className = "workshop-bar__left";

  if (isHub) {
    const title = document.createElement("span");
    title.className = "workshop-bar__home";
    title.textContent = "Aero Dispatch";
    left.append(title);
  } else {
    const link = document.createElement("a");
    link.className = "workshop-bar__home";
    link.href = "../";
    link.textContent = "← Aero Dispatch";
    left.append(link);
  }

  const stamp = document.createElement("span");
  stamp.className = "workshop-bar__stamp";
  stamp.textContent = "Est. 1958";
  left.append(stamp);

  if (screenName) {
    const screen = document.createElement("span");
    screen.className = "workshop-bar__lab";
    screen.textContent = screenName;
    left.append(screen);
  }

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "workshop-bar__theme";
  toggle.textContent = formatLabel(current);
  toggle.setAttribute("aria-label", "Switch cabin paper theme between Poster Paper, Night Flight, and Auto");

  toggle.addEventListener("click", () => {
    const nextIndex = (MODES.indexOf(current) + 1) % MODES.length;
    current = MODES[nextIndex];
    applyTheme(current);
    saveTheme(current);
    toggle.textContent = formatLabel(current);
  });

  bar.append(left, toggle);
  document.body.prepend(bar);
}

// Apply theme immediately so the render-blocking View Transition snapshot matches.
applyTheme(getStoredTheme());

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mountAppBar, { once: true });
} else {
  mountAppBar();
}
