import React from 'react';

const CheckboxInput = ({ label, name, checked, onChange }) => {
    return (
        <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
                type="checkbox"
                id={name}
                name={name}
                checked={checked || false}
                onChange={onChange}
            />
            <label htmlFor={name} style={{ marginBottom: 0, fontWeight: 500 }}>
                {label}
            </label>
        </div>
    );
};

export default CheckboxInput;
