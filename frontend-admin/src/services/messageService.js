import axiosClient from '../api/axiosClient';

const ENDPOINT = '/Messages';

const messageService = {
    getAll: () => axiosClient.get(ENDPOINT),
    getById: (id) => axiosClient.get(`${ENDPOINT}/${id}`),
    remove: (id) => axiosClient.delete(`${ENDPOINT}/${id}`)
};

export default messageService;
