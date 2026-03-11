import axiosClient from '../api/axiosClient';

const ENDPOINT = '/Banners';

const bannerService = {
    getAll: () => axiosClient.get(ENDPOINT),
    getById: (id) => axiosClient.get(`${ENDPOINT}/${id}`),
};

export default bannerService;
