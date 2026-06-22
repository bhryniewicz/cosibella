// Renders the product grid.

import { formatPrice } from "../lib/format.js";

/**
 * Creates an element with a class and text content.
 * @param {string} tag
 * @param {string} className
 * @param {string} [text]
 * @returns {HTMLElement}
 */
function el(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/**
 * Builds a single product card element.
 * Text is set via textContent to avoid HTML injection from API data.
 * @param {object} product
 * @returns {HTMLElement}
 */
function createCard(product) {
  const card = el("article", "product-card");
  card.dataset.id = String(product.id);
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `${product.name} — pokaż szczegóły`);

  const top = el("div", "product-card__top");
  top.append(
    el("span", "product-card__category", product.category),
    el("span", "product-card__id", `#${product.id}`),
  );

  card.append(
    top,
    el("h2", "product-card__name", product.name),
    el("p", "product-card__price", formatPrice(product.price)),
  );

  return card;
}

/**
 * Renders a list of products into the grid container.
 * @param {HTMLElement} container
 * @param {Array<object>} products
 */
export function renderProducts(container, products) {
  const fragment = document.createDocumentFragment();
  for (const product of products) {
    fragment.appendChild(createCard(product));
  }
  container.replaceChildren(fragment);
}
