import axios from "axios";
import { API_BASE_URL } from "./constants";

let currentAccessToken = null;
let currentRefreshToken = null;

export const setAuthTokens = (access, refresh) => {
  currentAccessToken = access;
  if (refresh !== undefined) {
    currentRefreshToken = refresh;
  }
};

export const getAccessToken = () => currentAccessToken;
export const getRefreshToken = () => currentRefreshToken;

export const clearAuthTokens = () => {
  currentAccessToken = null;
  currentRefreshToken = null;
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    if (currentAccessToken) {
      config.headers.Authorization = `Bearer ${currentAccessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (
      error.response?.status === 401 &&
      !originalRequest?._retry &&
      !originalRequest?.url?.includes("/auth/")
    ) {
      originalRequest._retry = true;
      if (currentRefreshToken) {
        try {
          const res = await axios.post(`${API_BASE_URL}/auth/refresh-token`, {
            refreshToken: currentRefreshToken,
          });
          const newAccessToken = res.data.accessToken;
          const newRefreshToken = res.data.refreshToken || currentRefreshToken;
          setAuthTokens(newAccessToken, newRefreshToken);
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        } catch {
          clearAuthTokens();
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
