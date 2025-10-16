import axios from "axios";
import { store } from "../redux/store";
import nProgress from "nprogress";
import { refreshToken } from "../services/apiServices";
import { doLogOut, updateAccessToken } from "../redux/action/userAction";

nProgress.configure({
  showSpinner: false,
  trickleSpeed: 50,
});

const instance = axios.create({
  baseURL: "http://localhost:8080/",
});

let isRefreshing = false;
let refreshQueue = [];

const processQueue = (error, token = null) => {
  refreshQueue.forEach((p) => {
    if (error) p.reject(error);
    else p.resolve(token);
  });
  refreshQueue = [];
};

// ===============================
// Request Interceptor
// ===============================
instance.interceptors.request.use(
  async (config) => {
    if (config.hasProgress !== false) nProgress.start();

    // Mặc định thêm token, trừ khi config.noAuth = true
    if (!config.noAuth) {
      const access_token = store.getState().user.account.access_token;
      if (access_token) {
        config.headers.Authorization = `Bearer ${access_token}`;
      }
    }

    return config;
  },
  (error) => {
    if (error.config?.hasProgress !== false) nProgress.done();
    return Promise.reject(error);
  }
);

// ===============================
// Response Interceptor
// ===============================
instance.interceptors.response.use(
  async (response) => {
    if (response.config.hasProgress !== false) nProgress.done();
    return response && response.data ? response.data : response;
  },
  async (error) => {
    if (error.config?.hasProgress !== false) nProgress.done();

    const originalRequest = error.config;
    const status = error?.response?.status;

    // Chỉ xử lý refresh token nếu:
    // - Không phải API noAuth (không cần token)
    // - Không phải API noRefresh (có token nhưng không tự động refresh)
    if (status === 401 && !originalRequest._retry && !originalRequest.noAuth && !originalRequest.noRefresh) {
      originalRequest._retry = true;

      if (isRefreshing) {
        // Chờ token mới nếu đang refresh
        return new Promise((resolve, reject) => {
          refreshQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return instance(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;
      try {
        const refresh_token = store.getState().user.account.refresh_token;
        if (!refresh_token) throw new Error("Missing refresh token");

        const response = await refreshToken(refresh_token);

        const newAccessToken = response.data.access_token;
        store.dispatch(updateAccessToken(newAccessToken));

        processQueue(null, newAccessToken);
        isRefreshing = false;

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return await instance(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        isRefreshing = false;
        store.dispatch(doLogOut());
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default instance;