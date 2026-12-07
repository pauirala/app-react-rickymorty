
const BASE_URL = 'https://rickandmortyapi.com' + '/api';

export async function fetchFromApi(endpoint, signal) {
  const response = await fetch(`${BASE_URL}${endpoint}`, { signal });
  if (!response.ok) {
    throw new Error(`Error ${response.status}: No se encontraron datos en esta dimensión`);
  }
  return response.json();
}
