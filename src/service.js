import storage from "./storage/localStorage.js";
const serviceMethod = {
  async register({ username, email, password }) {
    const response = await fetch("/api/v1/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
        role: "ADMIN",
        username: username,
      }),
    });
    const data = await response.json();
    return data?.data?.user ?? null;
  },
  async login({ username, password }) {
    const response = await fetch("/api/v1/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });
    const data = await response.json();
    return data?.data?.user ?? null;
  },

  async getCurrentUser() {
    const response = await fetch("/api/v1/users/current-user", {
      method: "GET",
      credentials: "include",
    });
    const data = await response.json();
    return data?.data ?? null;
  },

  async logout() {
    await fetch("/api/v1/users/logout", {
      method: "POST",
      credentials: "include",
    });
    storage.clearData();
    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");
    return true;
  },

  async refreshAccessToken() {
    const response = await fetch("/api/v1/users/refresh-token", {
      method: "POST",
      credentials: "include",
    });
    const token = await response.json();
    if (token.data) {
      return true;
    } else {
      return false;
    }
  },

  async researchPaper() {
    const response = await fetch(
      "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=computer%20scientist&format=json&origin=*",
    );
    const data = await response.json();
    return data.query.search;
  },
};

export default serviceMethod;
