import axiosClient from '../api/axiosClient';

const blogService = {
    getAll: () => axiosClient.get('/Blogs'),
    getById: (id) => axiosClient.get(`/Blogs/${id}`),
};

export default blogService;
