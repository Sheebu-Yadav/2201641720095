// src/utils/api.js
import axios from "axios";
import { logRequest } from "./logger";

const api = axios.create({
  baseURL: "http://20.244.56.144",
});

// Attach token + log requests
api.interceptors.request.use(
  async (config) => {
    const token = await getAuthToken();
    config.headers.Authorization = `Bearer ${token}`;

    // ✅ Mandatory log: Request details
    await logRequest("info", "Request sent", {
      url: config.url,
      method: config.method,
      data: config.data,
    });

    return config;
  },
  async (error) => {
    // ✅ Mandatory log: Request error
    await logRequest("error", "Request setup failed", { error: error.message });
    return Promise.reject(error);
  }
);

// Attach response logging
api.interceptors.response.use(
  async (response) => {
    // ✅ Mandatory log: Response details
    await logRequest("info", "Response received", {
      url: response.config.url,
      status: response.status,
      data: response.data,
    });
    return response;
  },
  async (error) => {
    // ✅ Mandatory log: Response error
    await logRequest("error", "API call failed", {
      url: error.config?.url,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });
    return Promise.reject(error);
  }
);

export default api;
