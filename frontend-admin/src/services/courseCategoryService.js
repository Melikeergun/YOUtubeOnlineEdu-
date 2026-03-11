import axiosClient from '../api/axiosClient';

const ENDPOINT = '/CourseCategories';

const courseCategoryService = {
    getAll: () => axiosClient.get(ENDPOINT),
    getById: (id) => axiosClient.get(`${ENDPOINT}/${id}`),
    create: (data) => axiosClient.post(ENDPOINT, data),
    update: (data) => axiosClient.put(ENDPOINT, data),
    remove: (id) => axiosClient.delete(`${ENDPOINT}/${id}`),

    // Real implementations (show/hide on home)
    showOnHome: (id) => axiosClient.get(`${ENDPOINT}/ShowOnHome/${id}`),
    hideFromHome: (id) => axiosClient.get(`${ENDPOINT}/DontShowOnHome/${id}`)
};

export default courseCategoryService;
