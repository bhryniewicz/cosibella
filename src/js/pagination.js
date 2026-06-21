// Client-side pagination: slicing logic and control rendering.

export const PAGE_SIZE = 8;

/**
 * Slices items for the requested page and clamps the page into range.
 * @param {Array<object>} items
 * @param {number} page
 * @param {number} [pageSize]
 * @returns {{ pageItems: Array<object>, totalPages: number, page: number }}
 */
export function paginate(items, page, pageSize = PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * pageSize;
  return {
    pageItems: items.slice(start, start + pageSize),
    totalPages,
    page: current,
  };
}

/**
 * Renders pagination controls. Hides itself when there is a single page.
 * @param {HTMLElement} container
 * @param {number} page
 * @param {number} totalPages
 * @param {(page: number) => void} onSelect
 */
export function renderPagination(container, page, totalPages, onSelect) {
  container.replaceChildren();

  if (totalPages <= 1) {
    container.hidden = true;
    return;
  }
  container.hidden = false;

  container.append(
    buildNav("‹", "Poprzednia strona", page > 1, () => onSelect(page - 1)),
  );

  for (let p = 1; p <= totalPages; p += 1) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pagination__page";
    btn.textContent = String(p);
    if (p === page) {
      btn.classList.add("is-active");
      btn.setAttribute("aria-current", "page");
    }
    btn.addEventListener("click", () => onSelect(p));
    container.append(btn);
  }

  container.append(
    buildNav("›", "Następna strona", page < totalPages, () => onSelect(page + 1)),
  );
}

function buildNav(symbol, label, enabled, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "pagination__nav";
  btn.textContent = symbol;
  btn.setAttribute("aria-label", label);
  btn.disabled = !enabled;
  if (enabled) btn.addEventListener("click", onClick);
  return btn;
}
