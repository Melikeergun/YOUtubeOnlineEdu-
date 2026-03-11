import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import courseCategoryService from '../../services/courseCategoryService';
import { emptyCourseCategoryCreateModel } from '../../models/courseCategoryModels';
import { validateCreateCourseCategory, validateUpdateCourseCategory } from '../../validators/courseCategoryValidators';
import Swal from 'sweetalert2';

const CourseCategoriesPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [form, setForm] = useState(emptyCourseCategoryCreateModel);
    const [isEditing, setIsEditing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});

    useEffect(() => {
        fetchCourseCategories();
    }, []);

    const fetchCourseCategories = async () => {
        try {
            setLoading(true);
            const res = await courseCategoryService.getAll();
            setItems(res || []);
            setError(null);
        } catch (err) {
            setError('Veriler çekilirken hata oluştu. Lütfen API bağlantısını kontrol edin.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const finalValue = type === 'checkbox' ? checked : value;

        setForm(prev => ({ ...prev, [name]: finalValue }));

        // Clear validation error when user types
        if (validationErrors[name]) {
            setValidationErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate Form
        const validationResult = isEditing
            ? validateUpdateCourseCategory(form)
            : validateCreateCourseCategory(form);

        if (!validationResult.isValid) {
            setValidationErrors(validationResult.errors);
            return;
        }

        try {
            setSubmitting(true);
            if (isEditing) {
                await courseCategoryService.update(form);
            } else {
                await courseCategoryService.create(form);
            }
            resetForm();
            await fetchCourseCategories();
        } catch (err) {
            alert('İşlem sırasında hata oluştu.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleEdit = (item) => {
        setForm({
            courseCategoryId: item.courseCategoryId,
            categoryName: item.categoryName || '',
            description: item.description || '',
            icon: item.icon || '',
            isShown: item.isShown || false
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
                await courseCategoryService.remove(id);
                await fetchCourseCategories();
                Swal.fire('Silindi!', 'Kayıt başarıyla silindi.', 'success');
            } catch (err) {
                Swal.fire('Hata!', 'Silme işlemi başarısız.', 'error');
            } finally {
                setSubmitting(false);
            }
        }
    };

    // Status Action Wrappers
    const handleShowOnHome = async (id) => {
        try {
            setSubmitting(true);
            await courseCategoryService.showOnHome(id);
            await fetchCourseCategories();
            Swal.fire('Başarılı', 'Ana sayfada gösterilecek.', 'success');
        } catch (err) {
            // Endpoint hasn't been implemented fallback
            if (err.response?.status === 404 || err.code === "ERR_BAD_REQUEST") {
                Swal.fire('Bilgi', 'Bu özellik backend tarafında henüz hazır değil.', 'info');
            } else {
                Swal.fire('Hata!', 'İşlem başarısız.', 'error');
            }
        } finally {
            setSubmitting(false);
        }
    };

    const handleHideFromHome = async (id) => {
        try {
            setSubmitting(true);
            await courseCategoryService.hideFromHome(id);
            await fetchCourseCategories();
            Swal.fire('Başarılı', 'Ana sayfadan kaldırıldı.', 'success');
        } catch (err) {
            // Endpoint hasn't been implemented fallback
            if (err.response?.status === 404 || err.code === "ERR_BAD_REQUEST") {
                Swal.fire('Bilgi', 'Bu özellik backend tarafında henüz hazır değil.', 'info');
            } else {
                Swal.fire('Hata!', 'İşlem başarısız.', 'error');
            }
        } finally {
            setSubmitting(false);
        }
    };


    const handleCancelEdit = () => {
        resetForm();
    };

    const resetForm = () => {
        setForm(emptyCourseCategoryCreateModel);
        setValidationErrors({});
        setIsEditing(false);
    };

    return (
        <div className="page-container">
            <PageHeader title="Kurs Kategorileri" subtitle="Kurs kategorilerini yönetin" />

            {error && <div className="error-message">{error}</div>}

            <div className="card">
                <h3>{isEditing ? 'Kayıt Güncelle' : 'Yeni Kayıt Ekle'}</h3>
                <form onSubmit={handleSubmit} style={{ marginTop: '16px' }}>

                    <div className="form-group">
                        <label className="form-label">Kurs Kategorisi Adı</label>
                        <input
                            type="text"
                            name="categoryName"
                            className={`form-control ${validationErrors.categoryName ? 'is-invalid' : ''}`}
                            value={form.categoryName}
                            onChange={handleChange}
                            style={{ borderColor: validationErrors.categoryName ? 'red' : '' }}
                        />
                        {validationErrors.categoryName && (
                            <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                {validationErrors.categoryName}
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Açıklama</label>
                        <textarea
                            name="description"
                            rows="3"
                            className={`form-control ${validationErrors.description ? 'is-invalid' : ''}`}
                            value={form.description}
                            onChange={handleChange}
                            style={{ borderColor: validationErrors.description ? 'red' : '' }}
                        ></textarea>
                        {validationErrors.description && (
                            <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                {validationErrors.description}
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
                            style={{ borderColor: validationErrors.icon ? 'red' : '' }}
                        />
                        {validationErrors.icon && (
                            <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                {validationErrors.icon}
                            </div>
                        )}
                    </div>

                    <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', marginBottom: '15px' }}>
                        <input
                            type="checkbox"
                            id="isShown"
                            name="isShown"
                            checked={form.isShown}
                            onChange={handleChange}
                            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                        />
                        <label htmlFor="isShown" className="form-label" style={{ marginBottom: 0, cursor: 'pointer' }}>Ana sayfada gösterilsin</label>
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
                                    <th>Kurs Kategori Adı</th>
                                    <th>Açıklama</th>
                                    <th>Gösterilme Durumu</th>
                                    <th>İşlemler</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item, index) => (
                                    <tr key={item.courseCategoryId}>
                                        <td>{index + 1}</td>
                                        <td>{item.categoryName}</td>
                                        <td>{item.description ? item.description.substring(0, 50) + '...' : ''}</td>
                                        <td>
                                            <span className={`badge ${item.isShown ? 'badge-success' : 'badge-secondary'}`} style={{ padding: '5px 10px', borderRadius: '4px', backgroundColor: item.isShown ? '#198754' : '#6c757d', color: '#fff' }}>
                                                {item.isShown ? 'Gösteriliyor' : 'Gösterilmiyor'}
                                            </span>
                                        </td>
                                        <td>
                                            {item.isShown ? (
                                                <button className="btn btn-sm btn-secondary" onClick={() => handleHideFromHome(item.courseCategoryId)} disabled={submitting} style={{ marginRight: '5px' }}>Gösterme</button>
                                            ) : (
                                                <button className="btn btn-sm btn-success" onClick={() => handleShowOnHome(item.courseCategoryId)} disabled={submitting} style={{ marginRight: '5px' }}>Göster</button>
                                            )}

                                            <button className="btn btn-sm btn-warning" onClick={() => handleEdit(item)} disabled={submitting} style={{ marginRight: '5px' }}>Düzenle</button>
                                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.courseCategoryId)} disabled={submitting}>Sil</button>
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

export default CourseCategoriesPage;
