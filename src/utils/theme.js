// The theme lives on <html class="dark">: index.html sets it before first paint,
// and this module reads/writes it. React subscribes via useSyncExternalStore, so
// prerendered HTML (server snapshot = dark) and the browser stay consistent.

export function subscribeTheme(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export const getThemeSnapshot = () => document.documentElement.classList.contains("dark");

// Dark is the default theme, so prerender as dark.
export const getServerThemeSnapshot = () => true;

export function setTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Storage can be blocked (private mode); the theme still works for this visit.
  }
}
