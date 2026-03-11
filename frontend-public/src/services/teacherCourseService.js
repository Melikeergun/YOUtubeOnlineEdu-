import axiosClient from '../api/axiosClient';

const ENDPOINT = '/Courses';

const teacherCourseService = {
    getMyCourses: (teacherId) => axiosClient.get(`${ENDPOINT}/GetCoursesByTeacher/${teacherId}`),
    createCourse: (data) => axiosClient.post(ENDPOINT, data),
    updateCourse: (data) => axiosClient.put(ENDPOINT, data),
    deleteCourse: (id) => axiosClient.delete(`${ENDPOINT}/${id}`),
    getById: (id) => axiosClient.get(`${ENDPOINT}/${id}`),
};

export default teacherCourseService;
