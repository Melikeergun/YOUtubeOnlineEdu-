import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import blogCategoryService from '../../services/blogCategoryService';
import { emptyBlogCategoryCreateModel } from '../../models/blogCategoryModels';
import { validateCreateBlogCategory, validateUpdateBlogCategory } from '../../validators/blogCategoryValidators';
import Swal from 'sweetalert2';

const BlogCategoriesPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [form, setForm] = useState(emptyBlogCategoryCreateModel);
    const [isEditing, setIsEditing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});

    useEffect(() => {
        fetchBlogCategories();
    }, []);

    const fetchBlogCategories = async () => {
        try {
            setLoading(true);
            const res = await blogCategoryService.getAll();
            setItems(res || []);
            setError(null);
        } catch (err) {
            setError('Veri çekilirken hata oluştu. Lütfen API bağlantısını kontrol edin.');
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

    // KRİTİK BUG FIX: Tek bir handleSubmit üzerinden forms edit ve create ayrımı
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate Form
        const validationResult = isEditing
            ? validateUpdateBlogCategory(form)
            : validateCreateBlogCategory(form);

        if (!validationResult.isValid) {
            setValidationErrors(validationResult.errors);
            return;
        }

        try {
            setSubmitting(true);
            if (isEditing) {
                // Update Action Bug Fix: create action should never be called here
                await blogCategoryService.update(form);
            } else {
                // Create Action Bug Fix: strict mapping
                await blogCategoryService.create({ name: form.name });
            }
            resetForm();
            await fetchBlogCategories();
        } catch (err) {
            alert('İşlem sırasında hata oluştu.');
        } finally {
            setSubmitting(false);
        }
    };

    // Doldurma Butonu (Doğrudan submit edilmez, sadece populate eder)
    const handleEdit = (item) => {
        setForm({
            blogCategoryId: item.blogCategoryId,
            name: item.name || ''
        });
        setValidationErrors({});
        setIsEditing(true); // Switch mode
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
                await blogCategoryService.remove(id);
                await fetchBlogCategories();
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
        setForm(emptyBlogCategoryCreateModel);
        setValidationErrors({});
        setIsEditing(false);
    };

    return (
        <div className="page-container">
            <PageHeader title="Blog Kategorileri" subtitle="Blog kategori kayıtlarını yönetin" />

            {error && <div className="error-message">{error}</div>}

            <div className="card">
                <h3>{isEditing ? 'Kayıt Güncelle' : 'Yeni Kayıt Ekle'}</h3>
                <form onSubmit={handleSubmit} style={{ marginTop: '16px' }}>

                    <div className="form-group">
                        <label className="form-label">Blog Kategorisi Adı</label>
                        <input
                            type="text"
                            name="name"
                            className={`form-control ${validationErrors.name ? 'is-invalid' : ''}`}
                            value={form.name}
                            onChange={handleChange}
                            style={{ borderColor: validationErrors.name ? 'red' : '' }}
                        />
                        {validationErrors.name && (
                            <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                {validationErrors.name}
                            </div>
                        )}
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
                                    <th>Blog Kategori Adı</th>
                                    <th>İşlemler</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item, index) => (
                                    <tr key={item.blogCategoryId}>
                                        <td>{index + 1}</td>
                                        <td>{item.name}</td>
                                        <td>
                                            <button className="btn btn-sm btn-warning" onClick={() => handleEdit(item)} disabled={submitting}>Düzenle</button>
                                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.blogCategoryId)} disabled={submitting}>Sil</button>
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

export default BlogCategoriesPage;
