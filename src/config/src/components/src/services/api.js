import { APP_CONFIG } from "../config/app.js";

const API_BASE_URL = APP_CONFIG.apiBaseUrl.replace(/\/+$/, "");

export async function apiRequest(endpoint, options = {}) {
  if (!API_BASE_URL) {
    throw new Error("A API ainda não está configurada.");
  }

  const response = await fetch(
    `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`,
    {
      ...options,
      headers: {
        "Accept": "application/json",
        ...options.headers
      }
    }
  );

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Erro HTTP: ${response.status}`);
  }

  return data;
}

export async function sendChatMessage(message) {
  return apiRequest("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message })
  });
}
