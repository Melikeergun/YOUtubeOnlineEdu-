import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import blogService from '../../services/blogService';
import blogCategoryService from '../../services/blogCategoryService';
import { emptyBlogCreateModel } from '../../models/blogModels';
import { validateCreateBlog, validateUpdateBlog } from '../../validators/blogValidators';
import Swal from 'sweetalert2';

const BlogsPage = () => {
    const [items, setItems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [form, setForm] = useState(emptyBlogCreateModel);
    const [isEditing, setIsEditing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);

            // Fetch both blogs and categories concurrently
            const [blogsRes, categoriesRes] = await Promise.all([
                blogService.getAll(),
                blogCategoryService.getAll()
            ]);

            setItems(blogsRes || []);
            setCategories(categoriesRes || []);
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
            ? validateUpdateBlog(form)
            : validateCreateBlog(form);

        if (!validationResult.isValid) {
            setValidationErrors(validationResult.errors);
            return;
        }

        try {
            setSubmitting(true);
            if (isEditing) {
                // Fix: Make sure backend property names are strictly passed
                await blogService.update(form);
            } else {
                // Create Payload: Tarihi otomatik ekliyoruz
                const createPayload = {
                    ...form,
                    blogDate: new Date().toISOString()
                };
                await blogService.create(createPayload);
            }
            resetForm();
            await fetchData(); // Refresh list to get new changes/relations
        } catch (err) {
            alert('İşlem sırasında hata oluştu.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleEdit = (item) => {
        setForm({
            blogId: item.blogId,
            title: item.title || '',
            content: item.content || '',
            imageUrl: item.imageUrl || '',
            blogCategoryId: item.blogCategoryId || '',
            blogDate: item.blogDate || new Date().toISOString().split('T')[0]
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
                await blogService.remove(id);

                // Refresh only blogs list for efficiency
                const blogsRes = await blogService.getAll();
                setItems(blogsRes || []);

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
        setForm(emptyBlogCreateModel);
        setValidationErrors({});
        setIsEditing(false);
    };

    // Helper to map category ID to Name
    const getCategoryName = (categoryId) => {
        const category = categories.find(c => c.blogCategoryId === categoryId);
        return category ? category.name : 'Bilinmeyen Kategori';
    };

    return (
        <div className="page-container">
            <PageHeader title="Bloglar" subtitle="Blog kayıtlarını yönetin" />

            {error && <div className="error-message">{error}</div>}

            <div className="card">
                <h3>{isEditing ? 'Kayıt Güncelle' : 'Yeni Kayıt Ekle'}</h3>
                <form onSubmit={handleSubmit} style={{ marginTop: '16px' }}>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Blog Başlığı</label>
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

                        <div className="form-group">
                            <label className="form-label">Blog Kategorisi</label>
                            <select
                                name="blogCategoryId"
                                className={`form-control ${validationErrors.blogCategoryId ? 'is-invalid' : ''}`}
                                value={form.blogCategoryId}
                                onChange={handleChange}
                                style={{ borderColor: validationErrors.blogCategoryId ? 'red' : '' }}
                            >
                                <option value="">Kategori seçiniz</option>
                                {categories.map((cat, index) => (
                                    <option key={cat.blogCategoryId || `cat-${index}`} value={cat.blogCategoryId}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                            {validationErrors.blogCategoryId && (
                                <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                    {validationErrors.blogCategoryId}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Görsel URL</label>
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
                        <label className="form-label">İçerik / Açıklama</label>
                        <textarea
                            name="content"
                            className={`form-control ${validationErrors.content ? 'is-invalid' : ''}`}
                            value={form.content}
                            onChange={handleChange}
                            rows="4"
                            style={{ borderColor: validationErrors.content ? 'red' : '' }}
                        ></textarea>
                        {validationErrors.content && (
                            <div className="text-danger" style={{ color: 'red', fontSize: '0.85rem', marginTop: '4px' }}>
                                {validationErrors.content}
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
                                    <th>Görsel</th>
                                    <th>Blog Başlığı</th>
                                    <th>Tarih</th>
                                    <th>Kategori</th>
                                    <th>Açıklama / İçerik</th>
                                    <th>İşlemler</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item, index) => (
                                    <tr key={item.blogId || `blog-${index}`}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <img
                                                src={item.imageUrl}
                                                alt="Blog"
                                                style={{ width: '75px', height: '75px', objectFit: 'cover', borderRadius: '4px' }}
                                            />
                                        </td>
                                        <td>{item.title}</td>
                                        <td>{item.blogDate ? new Date(item.blogDate).toLocaleDateString("tr-TR") : ''}</td>
                                        <td>
                                            {item.blogCategory?.name ? item.blogCategory.name : getCategoryName(item.blogCategoryId) || 'Kategori bilgisi yok'}
                                        </td>
                                        <td>
                                            {item.content ? item.content.substring(0, 50) + '...' : ''}
                                        </td>
                                        <td>
                                            <button className="btn btn-sm btn-warning" onClick={() => handleEdit(item)} disabled={submitting}>Düzenle</button>
                                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.blogId)} disabled={submitting}>Sil</button>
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

export default BlogsPage;
