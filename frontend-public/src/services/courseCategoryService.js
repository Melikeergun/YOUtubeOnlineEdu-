import axiosClient from '../api/axiosClient';

const ENDPOINT = '/CourseCategories';

const courseCategoryService = {
    getAll: () => axiosClient.get(ENDPOINT),
    getById: (id) => axiosClient.get(`${ENDPOINT}/${id}`),
    getActiveCategories: () => axiosClient.get(`${ENDPOINT}/GetActiveCourseCategories`),
};

export default courseCategoryService;
