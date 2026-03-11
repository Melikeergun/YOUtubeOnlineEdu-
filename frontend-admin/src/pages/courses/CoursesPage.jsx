import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import courseService from '../../services/courseService';
import courseCategoryService from '../../services/courseCategoryService';
import { emptyCourseCreateModel } from '../../models/courseModels';
import { validateCreateCourse, validateUpdateCourse } from '../../validators/courseValidators';
import Swal from 'sweetalert2';

const CoursesPage = () => {
    const [items, setItems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [form, setForm] = useState(emptyCourseCreateModel);
    const [isEditing, setIsEditing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [coursesRes, categoriesRes] = await Promise.all([
                courseService.getAll(),
                courseCategoryService.getAll()
            ]);

            setItems(coursesRes || []);
            setCategories(categoriesRes || []);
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

        // Convert to number strictly for validation/submission if needed
        const payload = {
            ...form,
            price: parseFloat(form.price)
        };

        // Validate Form
        const validationResult = isEditing
            ? validateUpdateCourse(payload)
            : validateCreateCourse(payload);

        if (!validationResult.isValid) {
            setValidationErrors(validationResult.errors);
            return;
        }

        try {
            setSubmitting(true);
            if (isEditing) {
                await courseService.update(payload);
            } else {
                await courseService.create(payload);
            }
            resetForm();
            await fetchData();
        } catch (err) {
            alert('İşlem sırasında hata oluştu.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleEdit = (item) => {
        setForm({
            courseId: item.courseId,
            courseName: item.courseName || '',
            description: item.description || '',
            imageUrl: item.imageUrl || '',
            price: item.price || 0,
            courseCategoryId: item.courseCategoryId || '',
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
                await courseService.remove(id);
                await fetchData();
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
            await courseService.showOnHome(id);
            await fetchData();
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
            await courseService.hideFromHome(id);
            await fetchData();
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
        setForm(emptyCourseCreateModel);
        setValidationErrors({});
        setIsEditing(false);
    };

    const getCategoryName = (id) => {
        const cat = categories.find(c => c.courseCategoryId === id);
        return cat ? cat.categoryName : id;
    }

    return (
        <div className="page-container">
            <PageHeader title="Kurslar" subtitle="Kurs kayıtlarını yönetin" />

            {error && <div className="error-message">{error}</div>}

            <div className="card">
                <h3>{isEditing ? 'Kayıt Güncelle' : 'Yeni Kayıt Ekle'}</h3>
                <form onSubmit={handleSubmit} style={{ marginTop: '16px' }}>

                    <div className="form-group">
                        <label className="form-label">Resim URL</label>
                        <input
                            type="text"
                            name="imageUrl"
                            className={`form-control ${validationErrors.imageUrl ? 'is-invalid' : ''}`}
                            value={form.imageUrl}
                            onChange={handleChange}
                            style={{ borderColor: validationErrors.imageUrl ? 'red' : '' }}
                        />
                        {validationErrors.imageUrl && (
                            <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                {validationErrors.imageUrl}
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Kurs Adı</label>
                        <input
                            type="text"
                            name="courseName"
                            className={`form-control ${validationErrors.courseName ? 'is-invalid' : ''}`}
                            value={form.courseName}
                            onChange={handleChange}
                            style={{ borderColor: validationErrors.courseName ? 'red' : '' }}
                        />
                        {validationErrors.courseName && (
                            <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                {validationErrors.courseName}
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Kurs Açıklaması</label>
                        <textarea
                            name="description"
                            className="form-control"
                            value={form.description || ''}
                            onChange={handleChange}
                            rows="4"
                            placeholder="Kurs hakkında detaylı açıklama yazın..."
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Fiyat</label>
                            <input
                                type="number"
                                name="price"
                                step="0.01"
                                className={`form-control ${validationErrors.price ? 'is-invalid' : ''}`}
                                value={form.price}
                                onChange={handleChange}
                                style={{ borderColor: validationErrors.price ? 'red' : '' }}
                            />
                            {validationErrors.price && (
                                <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                    {validationErrors.price}
                                </div>
                            )}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Kategori</label>
                            <select
                                name="courseCategoryId"
                                className={`form-control ${validationErrors.courseCategoryId ? 'is-invalid' : ''}`}
                                value={form.courseCategoryId}
                                onChange={handleChange}
                                style={{ borderColor: validationErrors.courseCategoryId ? 'red' : '' }}
                            >
                                <option value="">Kategori seçiniz</option>
                                {categories.map(cat => (
                                    <option key={cat.courseCategoryId} value={cat.courseCategoryId}>{cat.categoryName}</option>
                                ))}
                            </select>
                            {validationErrors.courseCategoryId && (
                                <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                    {validationErrors.courseCategoryId}
                                </div>
                            )}
                        </div>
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
                                    <th>Resim</th>
                                    <th>Kurs Adı</th>
                                    <th>Kategori</th>
                                    <th>Fiyat</th>
                                    <th>Gösterilme Durumu</th>
                                    <th>İşlemler</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item, index) => (
                                    <tr key={item.courseId}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <img
                                                src={item.imageUrl}
                                                alt="Course"
                                                style={{ width: '75px', height: '75px', objectFit: 'cover', borderRadius: '4px' }}
                                            />
                                        </td>
                                        <td>{item.courseName}</td>
                                        <td>{item.courseCategory?.categoryName ? item.courseCategory.categoryName : getCategoryName(item.courseCategoryId)}</td>
                                        <td>{item.price} TL</td>
                                        <td>
                                            <span className={`badge ${item.isShown ? 'badge-success' : 'badge-secondary'}`} style={{ padding: '5px 10px', borderRadius: '4px', backgroundColor: item.isShown ? '#198754' : '#6c757d', color: '#fff' }}>
                                                {item.isShown ? 'Gösteriliyor' : 'Gösterilmiyor'}
                                            </span>
                                        </td>
                                        <td>
                                            {item.isShown ? (
                                                <button className="btn btn-sm btn-secondary" onClick={() => handleHideFromHome(item.courseId)} disabled={submitting} style={{ marginRight: '5px' }}>Gösterme</button>
                                            ) : (
                                                <button className="btn btn-sm btn-success" onClick={() => handleShowOnHome(item.courseId)} disabled={submitting} style={{ marginRight: '5px' }}>Göster</button>
                                            )}

                                            <button className="btn btn-sm btn-warning" onClick={() => handleEdit(item)} disabled={submitting} style={{ marginRight: '5px' }}>Düzenle</button>
                                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.courseId)} disabled={submitting}>Sil</button>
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

export default CoursesPage;
