import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
});

// attach the token to every request
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user) {
    config.headers.Authorization = `Basic ${user.token}`;
  }
  return config;
});

// log out if the token has expired
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data?.message === "Invalid or expired token") {
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export const getError = (error) =>
  error.response?.data?.message || "Could not reach the server";

export default api;
