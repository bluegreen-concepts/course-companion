// Shows a word's definition when you point at a glossary link or tab to it.
// On a touch screen, the first tap shows it and a second tap opens the glossary.
// Without this script, the link just opens the glossary.

const popup = document.createElement("div");
popup.id = "glossary-popup";
popup.setAttribute("role", "tooltip");
popup.hidden = true;
document.body.append(popup);

let current: HTMLElement | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;

function show(link: HTMLElement) {
  clearTimeout(timer);
  if (link === current) return;
  hide();
  current = link;
  popup.textContent = link.dataset.definition ?? "";
  popup.hidden = false;
  link.setAttribute("aria-describedby", popup.id);

  // Above the word if there's room below the site header, otherwise under it.
  const word = link.getClientRects()[0];
  const gap = 6;
  const edge = 12;
  const above = word.top - popup.offsetHeight - gap;
  const left = Math.min(word.left, document.documentElement.clientWidth - popup.offsetWidth - edge);
  popup.style.left = `${Math.max(edge, left)}px`;
  popup.style.top = `${above > 72 ? above : word.bottom + gap}px`;
}

function hide() {
  clearTimeout(timer);
  current?.removeAttribute("aria-describedby");
  current = undefined;
  popup.hidden = true;
}

// A short wait, so you can move the pointer onto the box to read or copy it.
function hideSoon() {
  clearTimeout(timer);
  timer = setTimeout(hide, 200);
}

for (const link of document.querySelectorAll<HTMLElement>("a[data-definition]")) {
  link.addEventListener("pointerenter", (event) => event.pointerType === "mouse" && show(link));
  link.addEventListener("pointerleave", (event) => event.pointerType === "mouse" && hideSoon());
  link.addEventListener("focus", () => link.matches(":focus-visible") && show(link));
  link.addEventListener("blur", hide);

  let touched = false; // a keyboard "click" has no pointerdown, so it opens the glossary
  link.addEventListener("pointerdown", (event) => (touched = event.pointerType !== "mouse"));
  link.addEventListener("click", (event) => {
    if (!touched || link === current) return;
    event.preventDefault();
    show(link);
  });
}
// Tapping anywhere else closes it.
document.addEventListener("pointerdown", (event) => {
  const target = event.target as Node;
  if (!popup.contains(target) && !current?.contains(target)) hide();
});
popup.addEventListener("pointerenter", () => clearTimeout(timer));
popup.addEventListener("pointerleave", hideSoon);
document.addEventListener("keydown", (event) => event.key === "Escape" && hide());
document.addEventListener("scroll", hide, { passive: true, capture: true });
