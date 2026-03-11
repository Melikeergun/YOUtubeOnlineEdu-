import React from 'react';
import FormModal from '../forms/FormModal';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        onConfirm();
    };

    return (
        <FormModal isOpen={isOpen} onClose={onClose} title={title} onSubmit={handleSubmit}>
            <p>{message}</p>
        </FormModal>
    );
};

export default ConfirmDialog;
