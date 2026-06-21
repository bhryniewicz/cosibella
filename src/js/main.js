// Application entry point.

import { fetchProducts } from "./api.js";
import { renderProducts } from "./render.js";
import { showLoading, showError, clearStatus } from "./status.js";

const elements = {
  filters: document.getElementById("filters"),
  resultsSummary: document.getElementById("results-summary"),
  status: document.getElementById("status"),
  grid: document.getElementById("product-grid"),
  pagination: document.getElementById("pagination"),
  modalRoot: document.getElementById("modal-root"),
};

let allProducts = [];

async function init() {
  showLoading(elements.status);
  try {
    allProducts = await fetchProducts();
    clearStatus(elements.status);
    renderProducts(elements.grid, allProducts);
  } catch (error) {
    console.error(error);
    elements.grid.replaceChildren();
    showError(elements.status, error.message, init);
  }
}

init();

export { elements };
