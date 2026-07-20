import axios from "axios";
//process.env.REACT_APP_API_URL || "http://localhost:5000",
const api = axios.create({
  baseURL: "http://localhost:5000",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: false,
});

// Add request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log("Making request:", {
      url: `${config.baseURL}${config.url}`,
      method: config.method,
      headers: config.headers,
      data: config.data,
    });
    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  }
);

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log("Response received:", {
      status: response.status,
      data: response.data,
    });
    return response;
  },
  (error) => {
    console.error("API Error:", {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
    });

    // The API now returns errors as {"error": {code, message, details}}
    // (see ResearchRepo-API's error format doc). Normalize that onto
    // response.data.error / response.data.message as plain strings so
    // existing `error.response?.data?.error` / `.message` call sites
    // across the app keep working unchanged, while still exposing the
    // full structured error as response.data.errorInfo for code that
    // wants the machine-readable `code`/`details`.
    const data = error.response?.data;
    if (data && typeof data === "object" && data.error && typeof data.error === "object") {
      error.response.data = {
        ...data,
        error: data.error.message,
        message: data.error.message,
        errorInfo: data.error,
      };
    }

    return Promise.reject(error);
  }
);

// Test the connection immediately
const testConnection = async () => {
  try {
    console.log("Testing API connection...");
    const response = await api.get("/");
    console.log("Connection successful:", response.status);
  } catch (error) {
    console.error("Connection test failed:", error.message);
  }
};

testConnection();

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  console.log("Making request to:", config.url);
  return config;
});

export default api;
