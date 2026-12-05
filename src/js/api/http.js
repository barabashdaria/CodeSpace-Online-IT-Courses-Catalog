import axios from 'axios';

// json-server is a local development API, NOT part of static GitHub Pages.
const client = axios.create({ baseURL: 'http://localhost:5174', timeout: 7000 });
const cache = new Map();
const CACHE_MS = 30000;

export async function request(path, { method = 'GET', data, useCache = true } = {}) {
  const key = `${method}:${path}`;
  const cached = cache.get(key);
  if (method === 'GET' && useCache && cached && Date.now() - cached.time < CACHE_MS) {
    return structuredClone(cached.value);
  }
  const response = await client.request({ url: path, method, data });
  if (method === 'GET') {cache.set(key, { time: Date.now(), value: response.data });}
  else {cache.clear();}
  return response.data;
}

export function errorMessage(error) {
  if (!error.response) {return 'Cannot connect to the API. Start npm run dev:vite (json-server on port 5174).';}
  return `Server error: ${error.response.status}. Please try again.`;
}
