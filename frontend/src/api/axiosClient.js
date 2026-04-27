import axios from 'axios';

const axiosClient = axios.create({
    headers: {
        'Content-Type': 'application/json',
    },
});

// Thêm interceptor cho request (như middleware ở Frontend)
axiosClient.interceptors.request.use(
    (config) => {
        // Có thể config token hoặc các custom header tại đây
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Thêm interceptor cho response (như middleware ở Frontend)
axiosClient.interceptors.response.use(
    (response) => {
        // Trả về thẳng data để code gọn hơn, không cần phải gọi res.data.data nữa
        if (response && response.data) {
            return response.data;
        }
        return response;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default axiosClient;
