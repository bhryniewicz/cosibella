// Product detail modal (pop-up) showing every field returned by the API.
// Uses the native <dialog> element: the browser provides the focus trap,
// Escape-to-close, background inertness and focus restoration for free.

import { formatPrice } from "../lib/format.js";

/**
 * Opens a modal with the full details of a product.
 * @param {HTMLElement} root - the modal mount point.
 * @param {object} product
 */
export function openModal(root, product) {
  const dialog = document.createElement("dialog");
  dialog.className = "modal";
  dialog.setAttribute("aria-labelledby", "modal-title");

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "modal__close";
  closeBtn.setAttribute("aria-label", "Zamknij okno");
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", () => dialog.close());

  const header = document.createElement("div");
  header.className = "modal__header";
  header.append(stockBadge(product.stock));

  const title = document.createElement("h2");
  title.className = "modal__title";
  title.id = "modal-title";
  title.textContent = product.name;

  const price = document.createElement("p");
  price.className = "modal__price";
  price.textContent = formatPrice(product.price);

  const description = document.createElement("p");
  description.className = "modal__description";
  description.textContent = product.description ?? "Brak opisu.";

  const meta = document.createElement("dl");
  meta.className = "modal__meta";
  meta.append(metaRow("ID produktu", `#${product.id}`));
  meta.append(metaRow("Kategoria", product.category));

  if (Array.isArray(product.tags) && product.tags.length > 0) {
    const tagsWrap = document.createElement("div");
    tagsWrap.className = "modal__tags";
    for (const tag of product.tags) {
      tagsWrap.append(chip(tag, "tag"));
    }
    meta.append(metaRow("Tagi", tagsWrap));
  }

  dialog.append(closeBtn, header, title, price, description, meta);

  // Light-dismiss: a click on the ::backdrop is reported against the dialog
  // element itself, so anything inside the content has a different target.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  // The "close" event fires for every dismissal path (button, Escape, backdrop).
  dialog.addEventListener("close", () => {
    root.replaceChildren();
    document.body.classList.remove("modal-open");
  });

  root.replaceChildren(dialog);
  document.body.classList.add("modal-open");
  dialog.showModal();
}

function chip(text, className) {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = text;
  return span;
}

function stockBadge(inStock) {
  const span = document.createElement("span");
  span.className = `stock-badge ${inStock ? "stock-badge--in" : "stock-badge--out"}`;
  span.textContent = inStock ? "Dostępny" : "Niedostępny";
  return span;
}

function metaRow(label, value) {
  const fragment = document.createDocumentFragment();
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  if (value instanceof Node) {
    dd.append(value);
  } else {
    dd.textContent = value;
  }
  fragment.append(dt, dd);
  return fragment;
}
