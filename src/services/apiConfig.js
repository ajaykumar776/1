import axios from "axios";
import Cookies from "js-cookie";

const API_URL = process.env.REACT_APP_QL_API_URL || 'http://192.168.1.106:3000/api';

const Auth_API = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  timeout: 150000,
});

let store, apiResponseHandler;

// Setter to inject Redux store
export const setStore = (reduxStore) => {
  store = reduxStore;
};

// Setter to inject a custom response handler
export const setApiResponseHandler = (handler) => {
  apiResponseHandler = handler;
};

// Define publicly accessible endpoints (unauthenticated)
const PUBLIC_ENDPOINTS = ['user/login', 'user/verifyOTP','user/events/offline/ticket/details'];

// Request Interceptor
Auth_API.interceptors.request.use(
  (config) => {
    const token = Cookies.get("ql_token");
    const isPublic = PUBLIC_ENDPOINTS.some(path => config.url.includes(path));

    if (!token && !isPublic) {
      return Promise.reject(new axios.Cancel("Request canceled: No auth token."));
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    if (apiResponseHandler) {
      apiResponseHandler(error, true);
    }
    return Promise.reject(error);
  }
);

// Response Interceptor
Auth_API.interceptors.response.use(
  (response) => {
    if (apiResponseHandler) {
      apiResponseHandler(response);
    }
    return response;
  },
  (error) => {
    const isNetworkError = !error.response;
    const errorCode = error.code;

    if (isNetworkError) {
      Cookies.remove('ql_token');
      const message = {
        ECONNABORTED: "Request timed out. Please try again.",
        ERR_CONNECTION_REFUSED: "Cannot connect to the server. Please check your network.",
      }[errorCode] || "Network error. Please check your internet connection or try again later.";

      if (apiResponseHandler) {
        apiResponseHandler({ message, code: errorCode }, true);
      }

      return Promise.reject(error);
    }

    if (apiResponseHandler) {
      apiResponseHandler(error, true);
    }

    return Promise.reject(error);
  }
);

export default Auth_API;
