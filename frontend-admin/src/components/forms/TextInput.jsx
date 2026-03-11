import React from 'react';

const TextInput = ({ label, name, value, onChange, type = 'text', required = false, placeholder = '' }) => {
    return (
        <div className="form-group">
            <label className="form-label">
                {label} {required && <span style={{ color: 'red' }}>*</span>}
            </label>
            <input
                type={type}
                name={name}
                className="form-control"
                value={value || ''}
                onChange={onChange}
                required={required}
                placeholder={placeholder}
            />
        </div>
    );
};

export default TextInput;
