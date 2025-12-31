import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api", // backend base
  withCredentials: true,                // IMPORTANT for cookies
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: response interceptor (debug / global error handling)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
