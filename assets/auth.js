const SHOPKAITO_API = {
  baseUrl: "https://script.google.com/macros/s/AKfycbwowmLxPoJvrccGV6SFHelwJRE0xwP7x16iANs4dcsbVHhBu-3q-qWKmAa6ev-0YhUm/exec",
  async get(action) {
    const url = `${this.baseUrl}?action=${encodeURIComponent(action)}`;
    const res = await fetch(url);
    return res.json();
  },
  async post(action, payload = {}) {
    const res = await fetch(this.baseUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action, ...payload })
    });
    return res.json();
  },
  saveSession(data) {
    localStorage.setItem("kaito_token", data.token || "");
    localStorage.setItem("kaito_role", data.role || "");
    if (data.user) localStorage.setItem("kaito_user", JSON.stringify(data.user));
  },
  clearSession() {
    localStorage.removeItem("kaito_token");
    localStorage.removeItem("kaito_role");
    localStorage.removeItem("kaito_user");
  },
  getToken() { return localStorage.getItem("kaito_token") || ""; },
  getRole() { return localStorage.getItem("kaito_role") || ""; },
  formatMoney(n) { return Number(n || 0).toLocaleString("vi-VN") + "đ"; }
};
