// Application entry point and controller.

import { fetchProducts } from "./services/api.js";
import { renderProducts } from "./components/render.js";
import { showLoading, showError, showEmpty, clearStatus } from "./components/status.js";
import { getCategories, filterProducts, createCategorySelect } from "./components/filters.js";
import { createPriceSlider } from "./components/slider.js";
import { paginate, renderPagination } from "./components/pagination.js";
import { readStateFromUrl, validateState, writeStateToUrl } from "./services/state.js";
import { openModal } from "./components/modal.js";

const elements = {
  filters: document.getElementById("filters"),
  resultsSummary: document.getElementById("results-summary"),
  status: document.getElementById("status"),
  grid: document.getElementById("product-grid"),
  pagination: document.getElementById("pagination"),
  modalRoot: document.getElementById("modal-root"),
};

let allProducts = [];
let priceBounds = { min: 0, max: 0 };

const DEFAULT_STATE = {
  category: "all",
  minPrice: null,
  maxPrice: null,
  page: 1,
};

// Central application state, initialised from the URL.
let state = readStateFromUrl(DEFAULT_STATE);

/** Resets all filters back to their defaults and rebuilds the UI. */
function resetFilters() {
  state.category = "all";
  state.minPrice = null;
  state.maxPrice = null;
  state.page = 1;
  buildFilters();
  update();
}

/** Recomputes derived data and re-renders the product grid. */
function update() {
  const filtered = filterProducts(allProducts, state);

  if (filtered.length === 0) {
    elements.grid.replaceChildren();
    elements.resultsSummary.textContent = "";
    renderPagination(elements.pagination, 1, 1, () => {});
    showEmpty(elements.status, resetFilters);
    writeStateToUrl(state, priceBounds);
    return;
  }

  clearStatus(elements.status);

  const { pageItems, totalPages, page } = paginate(filtered, state.page);
  state.page = page;

  elements.resultsSummary.textContent =
    `Znaleziono ${filtered.length} ${pluralizeProducts(filtered.length)}`;
  renderProducts(elements.grid, pageItems);
  renderPagination(elements.pagination, page, totalPages, goToPage);
  writeStateToUrl(state, priceBounds);
}

/** Opens the detail modal for the product behind a card element. */
function openProductDetails(card) {
  const id = Number(card.dataset.id);
  const product = allProducts.find((p) => p.id === id);
  if (product) openModal(elements.modalRoot, product);
}

/** Wires click and keyboard activation of product cards (event delegation). */
function bindGridInteractions() {
  elements.grid.addEventListener("click", (event) => {
    const card = event.target.closest(".product-card");
    if (card) openProductDetails(card);
  });

  elements.grid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest(".product-card");
    if (!card) return;
    event.preventDefault();
    openProductDetails(card);
  });
}

/** Navigates to a page and scrolls the grid into view. */
function goToPage(page) {
  state.page = page;
  update();
  elements.grid.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Polish pluralization for the word "produkt". */
function pluralizeProducts(count) {
  if (count === 1) return "produkt";
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return "produkty";
  return "produktów";
}

/** Builds the filter controls once products are available. */
function buildFilters() {
  const categories = getCategories(allProducts);

  const categoryField = createCategorySelect(categories, state.category, (value) => {
    state.category = value;
    state.page = 1;
    update();
  });

  const priceField = createPriceSlider({
    min: priceBounds.min,
    max: priceBounds.max,
    valueMin: state.minPrice ?? priceBounds.min,
    valueMax: state.maxPrice ?? priceBounds.max,
    onChange: (lo, hi) => {
      state.minPrice = lo;
      state.maxPrice = hi;
      state.page = 1;
      update();
    },
  });

  const bar = document.createElement("div");
  bar.className = "filters__bar";
  bar.append(categoryField, priceField);

  elements.filters.replaceChildren(bar);
}

/** Computes the min/max price bounds from the loaded products. */
function computePriceBounds() {
  const prices = allProducts.map((p) => p.price);
  priceBounds = {
    min: Math.floor(Math.min(...prices)),
    max: Math.ceil(Math.max(...prices)),
  };
}

async function init() {
  showLoading(elements.status);
  try {
    allProducts = await fetchProducts();
    clearStatus(elements.status);
    computePriceBounds();
    validateState(state, getCategories(allProducts), priceBounds);
    bindGridInteractions();
    buildFilters();
    update();

    // Keep the UI in sync when the user navigates via the browser history.
    window.addEventListener("popstate", () => {
      state = readStateFromUrl(DEFAULT_STATE);
      validateState(state, getCategories(allProducts), priceBounds);
      buildFilters();
      update();
    });
  } catch (error) {
    console.error(error);
    elements.grid.replaceChildren();
    elements.filters.replaceChildren();
    showError(elements.status, error.message, init);
  }
}

init();

export { elements };
