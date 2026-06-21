// Shared formatting helpers.

const priceFormatter = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
});

/**
 * Formats a numeric price as Polish złoty currency.
 * @param {number} value
 * @returns {string}
 */
export function formatPrice(value) {
  return priceFormatter.format(value);
}
