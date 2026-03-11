import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/common/DataTable';
import FormModal from '../../components/forms/FormModal';
import TextInput from '../../components/forms/TextInput';
import CheckboxInput from '../../components/forms/CheckboxInput';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { subscriberService } from '../../services/subscriberService';
import { emptySubscriberModel } from '../../models/subscriberModels';

const SubscribersPage = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState(emptySubscriberModel);
    const [isEditMode, setIsEditMode] = useState(false);

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const res = await subscriberService.getAll();
            setData(res);
            setError(null);
        } catch (err) {
            setError('Failed to fetch data.');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateNew = () => {
        setFormData({ email: '', isActive: false });
        setIsEditMode(false);
        setIsModalOpen(true);
    };

    const handleEdit = (item) => {
        setFormData(item);
        setIsEditMode(true);
        setIsModalOpen(true);
    };

    const handleDeleteClick = (item) => {
        setItemToDelete(item);
        setIsDeleteModalOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!itemToDelete) return;
        try {
            setIsSubmitting(true);
            await subscriberService.remove(itemToDelete.subscriberId);
            setIsDeleteModalOpen(false);
            setItemToDelete(null);
            fetchData();
        } catch (err) {
            alert('Failed to delete item.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleFormChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        try {
            setIsSubmitting(true);
            if (isEditMode) {
                await subscriberService.update(formData);
            } else {
                await subscriberService.create({ email: formData.email, isActive: false });
            }
            setIsModalOpen(false);
            fetchData();
        } catch (err) {
            alert('Failed to save data.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const columns = [
        { header: 'ID', accessor: 'subscriberId' },
        { header: 'Email', accessor: 'email' },
        { header: 'Is Active', render: (row) => row.isActive ? 'Active' : 'Inactive' }
    ];

    return (
        <div>
            <PageHeader
                title="Subscribers Management"
                actionButton={<button className="btn btn-primary" onClick={handleCreateNew}>Add Subscriber</button>}
            />
            {error && <div className="error-message">{error}</div>}
            <div className="card">
                {loading ? <div className="loading">Loading...</div> : <DataTable columns={columns} data={data} onEdit={handleEdit} onDelete={handleDeleteClick} />}
            </div>
            <FormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={isEditMode ? 'Edit Subscriber' : 'Create Subscriber'} onSubmit={handleFormSubmit} isSubmitting={isSubmitting}>
                <TextInput label="Email" name="email" value={formData.email} onChange={handleFormChange} required />
                {isEditMode && (
                    <CheckboxInput label="Is Active?" name="isActive" checked={formData.isActive} onChange={handleFormChange} />
                )}
            </FormModal>
            <ConfirmDialog isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteConfirm} title="Confirm Delete" message="Are you sure you want to delete this subscriber?" />
        </div>
    );
};

export default SubscribersPage;
