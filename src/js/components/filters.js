// Filtering logic and filter-control construction.

/**
 * Returns a sorted, de-duplicated list of categories from the products.
 * @param {Array<object>} products
 * @returns {string[]}
 */
export function getCategories(products) {
  const unique = [...new Set(products.map((p) => p.category))];
  return unique.sort((a, b) => a.localeCompare(b, "pl"));
}

/**
 * Filters products by the current state (category + price range).
 * @param {Array<object>} products
 * @param {{category?: string, minPrice?: number|null, maxPrice?: number|null}} state
 * @returns {Array<object>}
 */
export function filterProducts(products, state) {
  const { category, minPrice, maxPrice } = state;
  return products.filter((p) => {
    if (category && category !== "all" && p.category !== category) return false;
    if (minPrice != null && p.price < minPrice) return false;
    if (maxPrice != null && p.price > maxPrice) return false;
    return true;
  });
}

/**
 * Builds a labelled category <select> control.
 * @param {string[]} categories
 * @param {string} selected - currently selected value ("all" or a category).
 * @param {(value: string) => void} onChange
 * @returns {HTMLElement} the field wrapper element.
 */
export function createCategorySelect(categories, selected, onChange) {
  const field = document.createElement("div");
  field.className = "filter-field";

  const label = document.createElement("label");
  label.className = "filter-field__label";
  label.htmlFor = "filter-category";
  label.textContent = "Kategoria";

  const select = document.createElement("select");
  select.className = "filter-field__control";
  select.id = "filter-category";

  const allOption = new Option("Wszystkie kategorie", "all");
  select.add(allOption);
  for (const category of categories) {
    select.add(new Option(category, category));
  }

  select.value = categories.includes(selected) ? selected : "all";
  select.addEventListener("change", () => onChange(select.value));

  field.append(label, select);
  return field;
}
