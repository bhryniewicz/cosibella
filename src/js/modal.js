// Product detail modal (pop-up) showing every field returned by the API.

import { formatPrice } from "./format.js";

let previouslyFocused = null;
let keydownHandler = null;

/**
 * Opens a modal with the full details of a product.
 * @param {HTMLElement} root - the modal mount point.
 * @param {object} product
 */
export function openModal(root, product) {
  previouslyFocused = document.activeElement;

  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";

  const dialog = document.createElement("div");
  dialog.className = "modal";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-labelledby", "modal-title");

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "modal__close";
  closeBtn.setAttribute("aria-label", "Zamknij okno");
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", () => closeModal(root));

  const header = document.createElement("div");
  header.className = "modal__header";
  header.append(
    chip(product.category, "modal__category"),
    stockBadge(product.stock),
  );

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
  meta.append(metaRow("Dostępność", product.stock ? "Dostępny" : "Niedostępny"));

  if (Array.isArray(product.tags) && product.tags.length > 0) {
    const tagsWrap = document.createElement("div");
    tagsWrap.className = "modal__tags";
    for (const tag of product.tags) {
      tagsWrap.append(chip(tag, "tag"));
    }
    meta.append(metaRow("Tagi", tagsWrap));
  }

  dialog.append(closeBtn, header, title, price, description, meta);
  overlay.append(dialog);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal(root);
  });

  keydownHandler = (event) => {
    if (event.key === "Escape") {
      closeModal(root);
      return;
    }
    if (event.key === "Tab") trapFocus(event, dialog);
  };
  document.addEventListener("keydown", keydownHandler);

  root.replaceChildren(overlay);
  document.body.classList.add("modal-open");
  closeBtn.focus();
}

/**
 * Closes the modal and restores focus.
 * @param {HTMLElement} root
 */
export function closeModal(root) {
  root.replaceChildren();
  document.body.classList.remove("modal-open");
  if (keydownHandler) {
    document.removeEventListener("keydown", keydownHandler);
    keydownHandler = null;
  }
  if (previouslyFocused && typeof previouslyFocused.focus === "function") {
    previouslyFocused.focus();
  }
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/** Keeps Tab focus cycling inside the dialog. */
function trapFocus(event, dialog) {
  const focusables = dialog.querySelectorAll(FOCUSABLE);
  if (focusables.length === 0) {
    event.preventDefault();
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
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
