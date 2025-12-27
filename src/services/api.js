import axios from "axios";

// 🔹 Main axios instance
const api = axios.create({
  baseURL: "http://localhost:8000/api",
  withCredentials: true // IMPORTANT: sends refresh token cookie
});

// 🔐 REQUEST INTERCEPTOR
// Attach access token to every request
api.interceptors.request.use(
  (config) => {
    let token = localStorage.getItem("accessToken");

    // Normalize token (strip accidental surrounding quotes)
    if (token && typeof token === "string") {
      token = token.replace(/^"|"$/g, "").trim();
    }

    if (token) {
      const headerValue = `Bearer ${token}`;
      config.headers.Authorization = headerValue;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 🔁 RESPONSE INTERCEPTOR
// Auto refresh access token when expired
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If access token expired or unauthorized, try refresh once
    const status = error.response?.status;
    if ((status === 401 || status === 403) && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const res = await axios.post(
          "http://localhost:8000/api/auth/refresh",
          {},
          { withCredentials: true }
        );

        const newAccessToken = res.data.accessToken;
        if (newAccessToken) {
          // Save and update defaults
          localStorage.setItem("accessToken", newAccessToken);
          api.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;

          // Update original request header and retry
          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

          return api(originalRequest);
        }
      } catch (err) {
        // Refresh failed → clear and redirect to login
        localStorage.removeItem("accessToken");
        window.location.href = "/login";
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
