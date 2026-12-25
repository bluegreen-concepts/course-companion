// On a narrow screen a wide table scrolls sideways. This lets keyboard users
// scroll it too, and only while it needs it.
const tables = document.querySelectorAll<HTMLElement>(".sl-markdown-content table");
const watcher = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    const table = target as HTMLElement;
    if (table.scrollWidth > table.clientWidth) table.tabIndex = 0;
    else table.removeAttribute("tabindex");
  }
});
tables.forEach((table) => watcher.observe(table));
