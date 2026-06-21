// Application entry point and controller.

import { fetchProducts } from "./api.js";
import { renderProducts } from "./render.js";
import { showLoading, showError, clearStatus } from "./status.js";
import { getCategories, filterProducts, createCategorySelect } from "./filters.js";
import { createPriceSlider } from "./slider.js";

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

// Central application state. Persisted to the URL in a later step.
const state = {
  category: "all",
  minPrice: null,
  maxPrice: null,
  page: 1,
};

/** Recomputes derived data and re-renders the product grid. */
function update() {
  const filtered = filterProducts(allProducts, state);
  renderProducts(elements.grid, filtered);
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
    buildFilters();
    update();
  } catch (error) {
    console.error(error);
    elements.grid.replaceChildren();
    elements.filters.replaceChildren();
    showError(elements.status, error.message, init);
  }
}

init();

export { elements };
