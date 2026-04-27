import axiosClient from './axiosClient';

const teacherApi = {
    getAll: (params) => {
        const url = '/api/teachers';
        return axiosClient.get(url, { params });
    },
    create: (data) => {
        const url = '/api/teachers';
        return axiosClient.post(url, data);
    }
};

export default teacherApi;
