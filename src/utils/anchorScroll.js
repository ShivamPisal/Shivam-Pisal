// Scroll so a section's top sits just below the fixed site header.
export function scrollToSectionById(id, behavior = "smooth") {
  if (!id) return;

  const element = document.getElementById(id);
  if (!element) return;
  const headerHeight = document.querySelector("header[data-site-header]")?.offsetHeight ?? 64;
  const targetTop = Math.max(0, window.scrollY + element.getBoundingClientRect().top - headerHeight - 8);

  window.scrollTo({ top: targetTop, behavior });
}
