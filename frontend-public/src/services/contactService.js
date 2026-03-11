import axiosClient from '../api/axiosClient';

const contactService = {
    getAll: () => axiosClient.get('/Contacts'),
};

export default contactService;
