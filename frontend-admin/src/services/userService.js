import axiosClient from '../api/axiosClient';

const ENDPOINT = '/Users';

const userService = {
    getAll: () => axiosClient.get(ENDPOINT),
    getById: (id) => axiosClient.get(`${ENDPOINT}/${id}`),
    getRolesByUserId: (id) => axiosClient.get(`${ENDPOINT}/${id}/roles`),
    assignRoles: (id, roles) => axiosClient.post(`${ENDPOINT}/${id}/roles`, roles)
};

export default userService;
