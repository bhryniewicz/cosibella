// Reads and writes application state to the URL query string,
// so filters and the current page survive a refresh or a shared link.

/**
 * Reads raw state from the current URL.
 * Values are validated against real data later (see validateState).
 * @param {object} defaults
 * @returns {object}
 */
export function readStateFromUrl(defaults) {
  const params = new URLSearchParams(window.location.search);
  const next = { ...defaults };

  if (params.has("category")) {
    next.category = params.get("category");
  }

  const min = Number(params.get("min"));
  if (params.has("min") && Number.isFinite(min)) next.minPrice = min;

  const max = Number(params.get("max"));
  if (params.has("max") && Number.isFinite(max)) next.maxPrice = max;

  const page = parseInt(params.get("page"), 10);
  if (Number.isInteger(page) && page > 0) next.page = page;

  return next;
}

/**
 * Clamps and sanitises state against the available categories and price bounds.
 * @param {object} state - mutated in place.
 * @param {string[]} categories
 * @param {{min: number, max: number}} bounds
 */
export function validateState(state, categories, bounds) {
  if (state.category !== "all" && !categories.includes(state.category)) {
    state.category = "all";
  }

  if (state.minPrice != null) {
    state.minPrice = clamp(state.minPrice, bounds.min, bounds.max);
  }
  if (state.maxPrice != null) {
    state.maxPrice = clamp(state.maxPrice, bounds.min, bounds.max);
  }
  if (state.minPrice != null && state.maxPrice != null && state.minPrice > state.maxPrice) {
    [state.minPrice, state.maxPrice] = [state.maxPrice, state.minPrice];
  }
}

/**
 * Writes the meaningful (non-default) parts of state to the URL.
 * @param {object} state
 * @param {{min: number, max: number}} bounds
 */
export function writeStateToUrl(state, bounds) {
  const params = new URLSearchParams();

  if (state.category && state.category !== "all") {
    params.set("category", state.category);
  }
  if (state.minPrice != null && state.minPrice > bounds.min) {
    params.set("min", String(state.minPrice));
  }
  if (state.maxPrice != null && state.maxPrice < bounds.max) {
    params.set("max", String(state.maxPrice));
  }
  if (state.page > 1) {
    params.set("page", String(state.page));
  }

  const query = params.toString();
  const url = query ? `${window.location.pathname}?${query}` : window.location.pathname;
  window.history.replaceState(null, "", url);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
