import axiosClient from '../api/axiosClient';

const ENDPOINT = '/Courses';

const courseService = {
    getAll: () => axiosClient.get(ENDPOINT),
    getById: (id) => axiosClient.get(`${ENDPOINT}/${id}`),
    getActiveCourses: () => axiosClient.get(`${ENDPOINT}/GetActiveCourses`),
    getCoursesByTeacher: (teacherId) => axiosClient.get(`${ENDPOINT}/GetCoursesByTeacher/${teacherId}`),
};

export default courseService;
