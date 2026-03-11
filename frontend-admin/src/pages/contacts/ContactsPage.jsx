import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import contactService from '../../services/contactService';
import { emptyContactCreateModel } from '../../models/contactModels';
import { validateCreateContact, validateUpdateContact } from '../../validators/contactValidators';
import Swal from 'sweetalert2';

const ContactsPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [form, setForm] = useState(emptyContactCreateModel);
    const [isEditing, setIsEditing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            setLoading(true);
            const res = await contactService.getAll();
            setItems(res || []);
            setError(null);
        } catch (err) {
            setError('Veriler çekilirken hata oluştu. Lütfen API bağlantısını kontrol edin.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        // Clear validation error when user types
        if (validationErrors[name]) {
            setValidationErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate Form
        const validationResult = isEditing
            ? validateUpdateContact(form)
            : validateCreateContact(form);

        if (!validationResult.isValid) {
            setValidationErrors(validationResult.errors);
            return;
        }

        try {
            setSubmitting(true);
            if (isEditing) {
                await contactService.update(form);
            } else {
                await contactService.create(form);
            }
            resetForm();
            await fetchContacts();
        } catch (err) {
            alert('İşlem sırasında hata oluştu.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleEdit = (item) => {
        setForm({
            contactId: item.contactId,
            mapUrl: item.mapUrl || '',
            address: item.address || '',
            phone: item.phone || '',
            email: item.email || ''
        });
        setValidationErrors({});
        setIsEditing(true);
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'Silmek istediğinize emin misiniz?',
            text: "Bu işlemi geri alamazsınız.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Evet, sil',
            cancelButtonText: 'İptal'
        });

        if (result.isConfirmed) {
            try {
                setSubmitting(true);
                await contactService.remove(id);
                await fetchContacts();
                Swal.fire('Silindi!', 'Kayıt başarıyla silindi.', 'success');
            } catch (err) {
                Swal.fire('Hata!', 'Silme işlemi başarısız.', 'error');
            } finally {
                setSubmitting(false);
            }
        }
    };

    const handleCancelEdit = () => {
        resetForm();
    };

    const resetForm = () => {
        setForm(emptyContactCreateModel);
        setValidationErrors({});
        setIsEditing(false);
    };

    return (
        <div className="page-container">
            <PageHeader title="İletişim Bilgileri" subtitle="İletişim kayıtlarını yönetin" />

            {error && <div className="error-message">{error}</div>}

            <div className="card">
                <h3>{isEditing ? 'Kayıt Güncelle' : 'Yeni Kayıt Ekle'}</h3>
                <form onSubmit={handleSubmit} style={{ marginTop: '16px' }}>

                    <div className="form-group">
                        <label className="form-label">Harita URL</label>
                        <input
                            type="text"
                            name="mapUrl"
                            className={`form-control ${validationErrors.mapUrl ? 'is-invalid' : ''}`}
                            value={form.mapUrl}
                            onChange={handleChange}
                            style={{ borderColor: validationErrors.mapUrl ? 'red' : '' }}
                        />
                        {validationErrors.mapUrl && (
                            <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                {validationErrors.mapUrl}
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Adres</label>
                        <input
                            type="text"
                            name="address"
                            className={`form-control ${validationErrors.address ? 'is-invalid' : ''}`}
                            value={form.address}
                            onChange={handleChange}
                            style={{ borderColor: validationErrors.address ? 'red' : '' }}
                        />
                        {validationErrors.address && (
                            <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                {validationErrors.address}
                            </div>
                        )}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Telefon</label>
                            <input
                                type="text"
                                name="phone"
                                className={`form-control ${validationErrors.phone ? 'is-invalid' : ''}`}
                                value={form.phone}
                                onChange={handleChange}
                                style={{ borderColor: validationErrors.phone ? 'red' : '' }}
                            />
                            {validationErrors.phone && (
                                <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                    {validationErrors.phone}
                                </div>
                            )}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                name="email"
                                className={`form-control ${validationErrors.email ? 'is-invalid' : ''}`}
                                value={form.email}
                                onChange={handleChange}
                                style={{ borderColor: validationErrors.email ? 'red' : '' }}
                            />
                            {validationErrors.email && (
                                <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                    {validationErrors.email}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary" disabled={submitting}>
                            {submitting ? 'İşlem yapılıyor...' : (isEditing ? 'Güncelle' : 'Kaydet')}
                        </button>
                        {isEditing && (
                            <button type="button" className="btn btn-secondary" disabled={submitting} onClick={handleCancelEdit}>
                                Vazgeç
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="card">
                {loading ? (
                    <div className="loading">Yükleniyor...</div>
                ) : items.length === 0 ? (
                    <div className="empty-state">Kayıt bulunamadı.</div>
                ) : (
                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Adres</th>
                                    <th>Telefon</th>
                                    <th>Email</th>
                                    <th>Harita</th>
                                    <th>İşlemler</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item, index) => (
                                    <tr key={item.contactId}>
                                        <td>{index + 1}</td>
                                        <td>{item.address}</td>
                                        <td>{item.phone}</td>
                                        <td>{item.email}</td>
                                        <td>
                                            {/* Harita URL Link formati */}
                                            {item.mapUrl ? (
                                                <a href={item.mapUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-info" style={{ textDecoration: 'none', color: '#fff', backgroundColor: '#0dcaf0', borderColor: '#0dcaf0' }}>
                                                    Harita
                                                </a>
                                            ) : '-'}
                                        </td>
                                        <td>
                                            <button className="btn btn-sm btn-warning" onClick={() => handleEdit(item)} disabled={submitting}>Düzenle</button>
                                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.contactId)} disabled={submitting}>Sil</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ContactsPage;
