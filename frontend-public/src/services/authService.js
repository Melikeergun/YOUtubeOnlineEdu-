import axiosClient from '../api/axiosClient';

const ENDPOINT = '/Auth';

const authService = {
    register: (data) => axiosClient.post(`${ENDPOINT}/Register`, data),
    login: (data) => axiosClient.post(`${ENDPOINT}/Login`, data)
};

export default authService;
