// Application entry point.
// Wiring of data fetching, filtering, pagination and the detail modal
// is added incrementally as each feature lands.

const elements = {
  filters: document.getElementById("filters"),
  resultsSummary: document.getElementById("results-summary"),
  status: document.getElementById("status"),
  grid: document.getElementById("product-grid"),
  pagination: document.getElementById("pagination"),
  modalRoot: document.getElementById("modal-root"),
};

function init() {
  // Feature modules are bootstrapped here in later steps.
  console.info("Cosibella product list — app initialised");
}

init();

export { elements };
