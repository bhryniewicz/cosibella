// Data access layer for the products API.

const API_URL = "https://s5.cosibella.pl/api/test/products";

/**
 * Fetches the product list from the API.
 *
 * @param {object} [options]
 * @param {AbortSignal} [options.signal] - optional abort signal.
 * @returns {Promise<Array<object>>} resolved with the array of products.
 * @throws {Error} when the request fails or the payload is malformed.
 */
export async function fetchProducts({ signal } = {}) {
  let response;

  try {
    response = await fetch(API_URL, { signal });
  } catch (cause) {
    if (cause?.name === "AbortError") throw cause;
    throw new Error("Nie udało się połączyć z serwerem. Sprawdź połączenie z internetem.", { cause });
  }

  if (!response.ok) {
    throw new Error(`Serwer zwrócił błąd (${response.status}). Spróbuj ponownie później.`);
  }

  let data;
  try {
    data = await response.json();
  } catch (cause) {
    throw new Error("Otrzymano nieprawidłowe dane z serwera.", { cause });
  }

  if (!Array.isArray(data)) {
    throw new Error("Otrzymano nieprawidłowe dane z serwera.");
  }

  return data;
}

export { API_URL };
