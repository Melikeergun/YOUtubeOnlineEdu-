import axiosClient from '../api/axiosClient';

const ENDPOINT = '/Blogs';

const teacherBlogService = {
    getMyBlogs: (writerId) => axiosClient.get(`${ENDPOINT}/GetBlogsByWriterId/${writerId}`),
};

export default teacherBlogService;
