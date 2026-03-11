import axiosClient from '../api/axiosClient';

const ENDPOINT = '/SocialMedias';

const socialMediaService = {
    getAll: () => axiosClient.get(ENDPOINT),
    getById: (id) => axiosClient.get(`${ENDPOINT}/${id}`),
    create: (data) => axiosClient.post(ENDPOINT, data),
    update: (data) => axiosClient.put(ENDPOINT, data),
    remove: (id) => axiosClient.delete(`${ENDPOINT}/${id}`),
};

export default socialMediaService;
