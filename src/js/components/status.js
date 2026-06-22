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

/**
 * Shows an "no results" message with an optional reset action.
 * @param {HTMLElement} container
 * @param {() => void} [onReset]
 */
export function showEmpty(container, onReset) {
  container.hidden = false;

  const wrap = document.createElement("div");
  wrap.className = "status__panel status__panel--empty";

  const heading = document.createElement("p");
  heading.className = "status__title";
  heading.textContent = "Brak produktów";

  const text = document.createElement("p");
  text.className = "status__message";
  text.textContent = "Żaden produkt nie pasuje do wybranych filtrów. Zmień kryteria wyszukiwania.";

  wrap.append(heading, text);

  if (typeof onReset === "function") {
    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "btn btn--ghost";
    reset.textContent = "Wyczyść filtry";
    reset.addEventListener("click", onReset);
    wrap.append(reset);
  }

  container.replaceChildren(wrap);
}

/**
 * Shows an error message with an optional retry action.
 * @param {HTMLElement} container
 * @param {string} message
 * @param {() => void} [onRetry]
 */
export function showError(container, message, onRetry) {
  container.hidden = false;

  const wrap = document.createElement("div");
  wrap.className = "status__panel status__panel--error";

  const icon = document.createElement("span");
  icon.className = "status__icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "!";

  const heading = document.createElement("p");
  heading.className = "status__title";
  heading.textContent = "Coś poszło nie tak";

  const text = document.createElement("p");
  text.className = "status__message";
  text.textContent = message;

  wrap.append(icon, heading, text);

  if (typeof onRetry === "function") {
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "btn btn--primary";
    retry.textContent = "Spróbuj ponownie";
    retry.addEventListener("click", onRetry);
    wrap.append(retry);
  }

  container.replaceChildren(wrap);
}
