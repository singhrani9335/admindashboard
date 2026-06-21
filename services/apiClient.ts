const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function apiGet<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`);

  if (!res.ok) {
    throw new Error("API request failed");
  }

  return res.json();
}