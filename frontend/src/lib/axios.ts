import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:3001/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

// FIXED INTERCEPTOR: Correctly pulls from Zustand Persist
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const authData = localStorage.getItem("auth-storage");

      if (authData) {
        try {
          // Zustand persist stores data as { state: { token: "...", user: {...} }, version: 0 }
          const parsedData = JSON.parse(authData);
          const token = parsedData.state?.token;

          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
            // Check your console to see if this prints
            console.log(
              "Token sent in header:",
              token.substring(0, 10) + "...",
            );
          } else {
            console.warn("No token found in auth-storage state");
          }
        } catch (error) {
          console.error("Axios Interceptor: Error parsing auth-storage", error);
        }
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default api;
