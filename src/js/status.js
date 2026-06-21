// Renders transient UI states (loading / error / empty) into a status region.

/**
 * Clears the status region.
 * @param {HTMLElement} container
 */
export function clearStatus(container) {
  container.replaceChildren();
  container.hidden = true;
}

/**
 * Shows a loading indicator.
 * @param {HTMLElement} container
 * @param {string} [message]
 */
export function showLoading(container, message = "Ładowanie produktów…") {
  container.hidden = false;

  const wrap = document.createElement("div");
  wrap.className = "status__panel status__panel--loading";

  const spinner = document.createElement("span");
  spinner.className = "spinner";
  spinner.setAttribute("aria-hidden", "true");

  const text = document.createElement("p");
  text.className = "status__message";
  text.textContent = message;

  wrap.append(spinner, text);
  container.replaceChildren(wrap);
}
