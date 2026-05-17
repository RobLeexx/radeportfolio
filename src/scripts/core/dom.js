export function mount(selector, markup) {
  const node = document.querySelector(selector);

  if (!node) {
    return;
  }

  node.innerHTML = markup;
}

export function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
