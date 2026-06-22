// Custom dual-handle price range slider (no dependencies).

import { formatPrice } from "../lib/format.js";

/**
 * Builds a dual-range price slider.
 *
 * @param {object} config
 * @param {number} config.min - lowest selectable value.
 * @param {number} config.max - highest selectable value.
 * @param {number} config.valueMin - initial lower value.
 * @param {number} config.valueMax - initial upper value.
 * @param {number} [config.step=1]
 * @param {(min: number, max: number) => void} config.onChange - debounced.
 * @returns {HTMLElement} the field wrapper element.
 */
export function createPriceSlider({ min, max, valueMin, valueMax, step = 1, onChange }) {
  const field = document.createElement("div");
  field.className = "filter-field";

  const label = document.createElement("span");
  label.className = "filter-field__label";
  label.id = "filter-price-label";
  label.textContent = "Cena";

  const output = document.createElement("p");
  output.className = "range__output";
  const outMin = document.createElement("span");
  const sep = document.createElement("span");
  sep.textContent = " – ";
  const outMax = document.createElement("span");
  output.append(outMin, sep, outMax);

  const slider = document.createElement("div");
  slider.className = "range";
  slider.setAttribute("role", "group");
  slider.setAttribute("aria-labelledby", "filter-price-label");

  const track = document.createElement("div");
  track.className = "range__track";
  const fill = document.createElement("div");
  fill.className = "range__fill";

  const inputMin = buildInput("min", min, max, step, valueMin, "Cena minimalna");
  const inputMax = buildInput("max", min, max, step, valueMax, "Cena maksymalna");

  slider.append(track, fill, inputMin, inputMax);
  field.append(label, output, slider);

  function refresh() {
    const lo = Number(inputMin.value);
    const hi = Number(inputMax.value);
    const span = max - min || 1;
    fill.style.left = `${((lo - min) / span) * 100}%`;
    fill.style.right = `${100 - ((hi - min) / span) * 100}%`;
    outMin.textContent = formatPrice(lo);
    outMax.textContent = formatPrice(hi);
    inputMin.setAttribute("aria-valuetext", formatPrice(lo));
    inputMax.setAttribute("aria-valuetext", formatPrice(hi));
  }

  let debounceId;
  function emit() {
    clearTimeout(debounceId);
    debounceId = setTimeout(() => {
      onChange(Number(inputMin.value), Number(inputMax.value));
    }, 160);
  }

  inputMin.addEventListener("input", () => {
    if (Number(inputMin.value) > Number(inputMax.value)) {
      inputMin.value = inputMax.value;
    }
    refresh();
    emit();
  });

  inputMax.addEventListener("input", () => {
    if (Number(inputMax.value) < Number(inputMin.value)) {
      inputMax.value = inputMin.value;
    }
    refresh();
    emit();
  });

  refresh();
  return field;
}

function buildInput(kind, min, max, step, value, ariaLabel) {
  const input = document.createElement("input");
  input.type = "range";
  input.className = `range__input range__input--${kind}`;
  input.min = String(min);
  input.max = String(max);
  input.step = String(step);
  input.value = String(value);
  input.setAttribute("aria-label", ariaLabel);
  return input;
}
