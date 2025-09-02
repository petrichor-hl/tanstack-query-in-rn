import axios from "axios";
const BASE_URL = "https://jsonplaceholder.typicode.com/";
const DEFAULT_TIMEOUT = 25000; // ms

// Tạo axiosInstance để thực hiện nhiều yêu cầu với các cấu hình giống nhau
// (ví dụ: base URL, headers, timeout, etc.)
export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: DEFAULT_TIMEOUT, // Thiết lập timeout nếu cần
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    console.log(`REQ: [${config.method}] --> ${config.url} - ⏰`);

    return config;
  },
  (error) => {
    console.log(`REQ: [${error.method}] --> ${error.url} - ❌`);
    return Promise.reject(error);
  }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    console.log(
      `RES: [${response.config.method}] --> ${response.config.url} - ✅`
    );

    return response;
  },
  (error) => {
    console.log(`RES: [${error.config.method}] --> ${error.config.url} - ❌`);
    return Promise.reject(error);
  }
);

/*
Tác dụng của interceptors
- Thêm token
- Xử lý lỗi hoặc refresh token
- Ghi log, hiển thị loading
*/
