import axiosClient from '../api/axiosClient';

const ENDPOINT = '/BlogCategories';

const blogCategoryService = {
    getAll: () => axiosClient.get(ENDPOINT),
    getById: (id) => axiosClient.get(`${ENDPOINT}/${id}`),
    create: (data) => axiosClient.post(ENDPOINT, data),
    update: (data) => axiosClient.put(ENDPOINT, data),
    remove: (id) => axiosClient.delete(`${ENDPOINT}/${id}`)
};

export default blogCategoryService;
