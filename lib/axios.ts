import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials:true
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = axios.isAxiosError(error) ? error.response?.status : undefined;
    const isLoginRequest = error?.config?.url?.includes("/login")

    if (status === 401 && !isLoginRequest && window.location.pathname!=="/login") {
      window.location.replace("/login")
    }
    return Promise.reject(error)
  }
)
