import axiosClient from '../api/axiosClient';

const ENDPOINT = '/Roles';

const roleService = {
    getAll: () => axiosClient.get(ENDPOINT),
    create: (data) => axiosClient.post(ENDPOINT, data),
    remove: (id) => axiosClient.delete(`${ENDPOINT}/${id}`)
};

export default roleService;
