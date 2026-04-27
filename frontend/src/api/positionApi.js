import axiosClient from './axiosClient';

const positionApi = {
    getAll: () => {
        const url = '/api/teacher-positions';
        return axiosClient.get(url);
    },
    create: (data) => {
        const url = '/api/teacher-positions';
        return axiosClient.post(url, data);
    }
};

export default positionApi;
