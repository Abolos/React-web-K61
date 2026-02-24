import axios from "axios";
import { BASE_API } from "../shared/constants/app";
import { getRefreshToken } from "./Api";
import { refreshTokenSuccess } from "../redux-setup/reducers/auth";
import store from "../redux-setup/store";

const Htttp = axios.create({
  baseURL: BASE_API,
  withCredentials: true,
});

// Biến để kiểm soát refresh token không bị lặp vô hạn
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

const performLogout = () => {
  // Dispatch action logout để reset toàn bộ Redux state
  store.dispatch({ type: "authReducer/logout" });

  // Hiển thị thông báo
  if (typeof window !== "undefined") {
    alert(
      "Tài khoản của bạn đã được đăng nhập ở nơi khác. Vui lòng đăng nhập lại.",
    );

    // Chuyển hướng về trang login
    setTimeout(() => {
      window.location.href = "/login";
    }, 500);
  }
};

Htttp.interceptors.request.use(
  async (config) => {
    const token = store.getState().auth.auth.accessToken;
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

Htttp.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    const { response } = error;

    // Xử lý khi token bị revoked (đăng nhập ở nơi khác)
    if (response?.data?.message === "Access Token has been revoked") {
      // Thực hiện logout hoàn toàn
      performLogout();
      return Promise.reject(error);
    }

    // Xử lý khi token hết hạn (cần refresh)
    if (response?.data?.message === "Access token expired") {
      // Nếu đang request refresh token thì reject luôn
      if (originalRequest.url.includes("/auth/customers/refresh")) {
        // Kiểm tra thêm nếu refresh token cũng bị revoked
        if (response?.data?.message === "Access Token has been revoked") {
          performLogout();
        }
        return Promise.reject(error);
      }

      // Nếu đang refresh thì thêm request vào queue
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers["Authorization"] = `Bearer ${token}`;
            return Htttp(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshResponse = await getRefreshToken();
        const newAccessToken = refreshResponse.data.accessToken;

        // Cập nhật token mới vào store
        store.dispatch(refreshTokenSuccess({ newAccessToken }));

        // Cập nhật header cho request gốc
        originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;

        // Process queue
        processQueue(null, newAccessToken);
        isRefreshing = false;

        // Retry request gốc
        return Htttp(originalRequest);
      } catch (refreshError) {
        // Nếu refresh token cũng lỗi
        console.error("Refresh token failed:", refreshError);

        // Kiểm tra nếu refresh token bị revoked
        if (
          refreshError.response?.data?.message ===
          "Access Token has been revoked"
        ) {
          performLogout();
        }

        // Xử lý các lỗi refresh token khác
        if (
          refreshError.response?.status === 401 ||
          refreshError.response?.data?.message?.includes("Invalid") ||
          refreshError.response?.data?.message?.includes("expired") ||
          refreshError.response?.data?.message?.includes("not found")
        ) {
          performLogout();
        }

        processQueue(refreshError, null);
        isRefreshing = false;
        return Promise.reject(refreshError);
      }
    }

    // Xử lý các lỗi 401 khác (token không hợp lệ)
    if (response?.status === 401) {
      const errorMessage =
        response?.data?.message || "Phiên đăng nhập không hợp lệ";

      // Kiểm tra nếu token bị revoked nhưng message hơi khác
      if (
        errorMessage.includes("revoked") ||
        errorMessage.includes("invalid") ||
        errorMessage.includes("malformed")
      ) {
        performLogout();
      }

      // Xử lý các lỗi 401 khác (chỉ logout nếu chưa retry)
      if (
        !originalRequest._retry &&
        !errorMessage.includes("Access token expired")
      ) {
        performLogout();
      }
    }

    return Promise.reject(error);
  },
);

export default Htttp;
