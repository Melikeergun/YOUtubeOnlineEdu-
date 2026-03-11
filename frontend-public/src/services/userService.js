import axiosClient from '../api/axiosClient';

const userService = {
    getAll: () => axiosClient.get('/Users'),
    getTeachers: () => axiosClient.get('/Users/Teachers'),
    getById: (id) => axiosClient.get(`/Users/${id}`),
};

export default userService;
