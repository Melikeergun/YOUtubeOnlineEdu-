import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import socialMediaService from '../../services/socialMediaService';
import { emptySocialMediaCreateModel } from '../../models/socialMediaModels';
import { validateCreateSocialMedia, validateUpdateSocialMedia } from '../../validators/socialMediaValidators';
import Swal from 'sweetalert2';

const SocialMediasPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [form, setForm] = useState(emptySocialMediaCreateModel);
    const [isEditing, setIsEditing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});

    useEffect(() => {
        fetchSocialMedias();
    }, []);

    const fetchSocialMedias = async () => {
        try {
            setLoading(true);
            const res = await socialMediaService.getAll();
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
        setForm({ ...form, [name]: value });

        // Clear validation error when user types
        if (validationErrors[name]) {
            setValidationErrors({ ...validationErrors, [name]: null });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate Form
        const validationResult = isEditing ? validateUpdateSocialMedia(form) : validateCreateSocialMedia(form);
        if (!validationResult.isValid) {
            setValidationErrors(validationResult.errors);
            return;
        }

        try {
            setSubmitting(true);
            if (isEditing) {
                await socialMediaService.update(form);
            } else {
                await socialMediaService.create(form);
            }
            resetForm();
            await fetchSocialMedias();
        } catch (err) {
            alert('İşlem sırasında hata oluştu.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleEdit = (item) => {
        setForm({
            socialMediaId: item.socialMediaId,
            title: item.title || '',
            url: item.url || '',
            icon: item.icon || ''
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
                await socialMediaService.remove(id);
                await fetchSocialMedias();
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
        setForm(emptySocialMediaCreateModel);
        setValidationErrors({});
        setIsEditing(false);
    };

    return (
        <div className="page-container">
            <PageHeader title="Sosyal Medya Hesapları" subtitle="Sosyal medya bağlantılarını yönetin" />

            {error && <div className="error-message">{error}</div>}

            <div className="card">
                <h3>{isEditing ? 'Kayıt Güncelle' : 'Yeni Kayıt Ekle'}</h3>
                <form onSubmit={handleSubmit} style={{ marginTop: '16px' }}>

                    <div className="form-group">
                        <label className="form-label">Sosyal Medya Adı</label>
                        <input
                            type="text"
                            name="title"
                            className={`form-control ${validationErrors.title ? 'is-invalid' : ''}`}
                            value={form.title}
                            onChange={handleChange}
                            style={{ borderColor: validationErrors.title ? 'red' : '' }}
                        />
                        {validationErrors.title && (
                            <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                {validationErrors.title}
                            </div>
                        )}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Sosyal Medya URL Linki</label>
                            <input
                                type="text"
                                name="url"
                                className={`form-control ${validationErrors.url ? 'is-invalid' : ''}`}
                                value={form.url}
                                onChange={handleChange}
                                style={{ borderColor: validationErrors.url ? 'red' : '' }}
                            />
                            {validationErrors.url && (
                                <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                    {validationErrors.url}
                                </div>
                            )}
                        </div>

                        <div className="form-group">
                            <label className="form-label">İkon</label>
                            <input
                                type="text"
                                name="icon"
                                className={`form-control ${validationErrors.icon ? 'is-invalid' : ''}`}
                                value={form.icon}
                                onChange={handleChange}
                                placeholder="Örn: fa fa-facebook"
                                style={{ borderColor: validationErrors.icon ? 'red' : '' }}
                            />
                            {validationErrors.icon && (
                                <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                    {validationErrors.icon}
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
                                    <th>Sosyal Medya</th>
                                    <th>İşlemler</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item, index) => (
                                    <tr key={item.socialMediaId}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <i className={item.icon} style={{ fontSize: '1.2rem', color: '#555' }}></i>
                                                <a
                                                    href={item.url.startsWith('http') ? item.url : `https://${item.url}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    style={{ color: '#0dcaf0', textDecoration: 'none', fontWeight: '500' }}
                                                >
                                                    {item.title}
                                                </a>
                                            </div>
                                        </td>
                                        <td>
                                            <button className="btn btn-sm btn-warning" onClick={() => handleEdit(item)} disabled={submitting} style={{ marginRight: '5px' }}>Düzenle</button>
                                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.socialMediaId)} disabled={submitting}>Sil</button>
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

export default SocialMediasPage;
