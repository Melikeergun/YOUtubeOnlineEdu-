import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/common/DataTable';
import FormModal from '../../components/forms/FormModal';
import TextInput from '../../components/forms/TextInput';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { testimonialService } from '../../services/testimonialService';
import { emptyTestimonialModel } from '../../models/testimonialModels';

const TestimonialsPage = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState(emptyTestimonialModel);
    const [isEditMode, setIsEditMode] = useState(false);

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const res = await testimonialService.getAll();
            setData(res);
            setError(null);
        } catch (err) {
            setError('Failed to fetch data.');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateNew = () => {
        setFormData(emptyTestimonialModel);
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
            await testimonialService.remove(itemToDelete.testimonialId);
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
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? Number(value) : value
        }));
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        try {
            setIsSubmitting(true);
            if (isEditMode) {
                await testimonialService.update(formData);
            } else {
                await testimonialService.create(formData);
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
        { header: 'ID', accessor: 'testimonialId' },
        { header: 'Name', accessor: 'name' },
        { header: 'Title', accessor: 'title' },
        { header: 'Star', accessor: 'star' }
    ];

    return (
        <div>
            <PageHeader
                title="Testimonials Management"
                actionButton={<button className="btn btn-primary" onClick={handleCreateNew}>Add Testimonial</button>}
            />
            {error && <div className="error-message">{error}</div>}
            <div className="card">
                {loading ? <div className="loading">Loading...</div> : <DataTable columns={columns} data={data} onEdit={handleEdit} onDelete={handleDeleteClick} />}
            </div>
            <FormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={isEditMode ? 'Edit Testimonial' : 'Create Testimonial'} onSubmit={handleFormSubmit} isSubmitting={isSubmitting}>
                <TextInput label="Name" name="name" value={formData.name} onChange={handleFormChange} required />
                <TextInput label="Title" name="title" value={formData.title} onChange={handleFormChange} required />
                <TextInput label="Comment" name="comment" value={formData.comment} onChange={handleFormChange} required />
                <TextInput label="Image URL" name="imageUrl" value={formData.imageUrl} onChange={handleFormChange} />
                <TextInput label="Star (1-5)" name="star" type="number" value={formData.star} onChange={handleFormChange} required />
            </FormModal>
            <ConfirmDialog isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteConfirm} title="Confirm Delete" message="Are you sure you want to delete this record?" />
        </div>
    );
};

export default TestimonialsPage;
