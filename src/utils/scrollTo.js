/**
 * Smoothly scrolls to an element by id and updates the URL hash.
 * Using this instead of a bare <a href="#id"> avoids cases where the
 * default browser anchor jump gets swallowed (e.g. inside sandboxed
 * preview frames) and lets us also close the mobile menu in the same click.
 */
export function scrollToId(id) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (window.history?.replaceState) {
    window.history.replaceState(null, '', `#${id}`);
  }
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
