const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5050";

function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("mednow_token");
}

async function request(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  register: (payload) => request("/api/auth/register", { method: "POST", body: payload, auth: false }),
  login: (payload) => request("/api/auth/login", { method: "POST", body: payload, auth: false }),
  me: () => request("/api/auth/me"),

  searchMedicines: (q, lat, lng) => {
    const params = new URLSearchParams({ q });
    if (lat != null && lng != null) {
      params.set("lat", lat);
      params.set("lng", lng);
    }
    return request(`/api/catalog/search?${params.toString()}`);
  },

  placeOrder: (payload) => request("/api/orders", { method: "POST", body: payload }),
  myOrders: () => request("/api/orders/mine"),
  getOrder: (id) => request(`/api/orders/${id}`),
  createPharmacy: (payload) => request("/api/pharmacies", { method: "POST", body: payload }),
};

export { BASE_URL };
