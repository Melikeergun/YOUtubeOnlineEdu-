import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import teacherCourseService from '../../services/teacherCourseService';
import courseCategoryService from '../../services/courseCategoryService';

const getStoredUser = () => {
    try {
        const raw = localStorage.getItem('user');
        return raw ? JSON.parse(raw) : null;
    } catch { return null; }
};

const TeacherUpdateCoursePage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [form, setForm] = useState({ courseId: 0, courseName: '', imageUrl: '', courseCategoryId: '', price: '' });
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [fieldErrors, setFieldErrors] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [courseRes, catRes] = await Promise.all([
                    teacherCourseService.getById(id),
                    courseCategoryService.getAll(),
                ]);
                const c = courseRes;
                setForm({
                    courseId: c.courseId,
                    courseName: c.courseName || '',
                    imageUrl: c.imageUrl || '',
                    courseCategoryId: c.courseCategoryId?.toString() || '',
                    price: c.price?.toString() || '',
                });
                setCategories(catRes.data);
            } catch (err) {
                setError('Kurs bilgileri yüklenemedi.');
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const validate = () => {
        const errs = [];
        if (!form.courseName.trim()) errs.push('Kurs adı boş olamaz.');
        if (!form.imageUrl.trim()) errs.push('Resim URL boş olamaz.');
        if (!form.courseCategoryId) errs.push('Kategori seçilmelidir.');
        if (!form.price || isNaN(form.price) || Number(form.price) <= 0) errs.push('Fiyat pozitif bir sayı olmalıdır.');
        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFieldErrors([]);
        setError(null);
        const errs = validate();
        if (errs.length > 0) { setFieldErrors(errs); return; }

        const user = getStoredUser();
        if (!user?.id) { setError('Kullanıcı bilgisi bulunamadı. Lütfen tekrar giriş yapın.'); return; }

        const payload = {
            courseId: form.courseId,
            courseName: form.courseName,
            imageUrl: form.imageUrl,
            courseCategoryId: parseInt(form.courseCategoryId),
            price: parseFloat(form.price),
            isShown: false,
            appUserId: user.id,
        };

        setSubmitting(true);
        try {
            await teacherCourseService.updateCourse(payload);
            navigate('/teacher/my-courses');
        } catch (err) {
            setError(err.response?.data?.message || 'Kurs güncellenirken hata oluştu.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="text-center py-5 text-muted">Yükleniyor...</div>;

    return (
        <div>
            <div className="mb-4">
                <h4 className="fw-bold mb-0">Kurs Güncelle</h4>
                <p className="text-muted mt-1" style={{ fontSize: '0.9rem' }}>Kurs bilgilerini düzenleyin.</p>
            </div>

            <div className="card shadow-sm border-0" style={{ maxWidth: 640 }}>
                <div className="card-body p-4">
                    {fieldErrors.length > 0 && (
                        <div className="alert alert-danger py-2 mb-3">
                            <ul className="mb-0 ps-3">
                                {fieldErrors.map((e, i) => <li key={i}>{e}</li>)}
                            </ul>
                        </div>
                    )}
                    {error && <div className="alert alert-danger py-2 mb-3">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label fw-medium">Kurs Adı</label>
                            <input type="text" name="courseName" value={form.courseName} onChange={handleChange} className="form-control" />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-medium">Resim URL</label>
                            <input type="text" name="imageUrl" value={form.imageUrl} onChange={handleChange} className="form-control" />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-medium">Kategori</label>
                            <select name="courseCategoryId" value={form.courseCategoryId} onChange={handleChange} className="form-select">
                                <option value="">-- Kategori Seçin --</option>
                                {categories.map(c => (
                                    <option key={c.courseCategoryId} value={c.courseCategoryId}>{c.categoryName}</option>
                                ))}
                            </select>
                        </div>
                        <div className="mb-4">
                            <label className="form-label fw-medium">Fiyat (TL)</label>
                            <input type="number" name="price" value={form.price} onChange={handleChange} className="form-control" min="0" step="0.01" />
                        </div>
                        <div className="d-flex justify-content-between">
                            <button type="button" className="btn btn-light" onClick={() => navigate('/teacher/my-courses')} disabled={submitting}>
                                <i className="fa fa-arrow-left me-2"></i> İptal
                            </button>
                            <button type="submit" className="btn btn-primary" disabled={submitting}>
                                <i className="fa fa-save me-2"></i>
                                {submitting ? 'Güncelleniyor...' : 'Güncelle'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default TeacherUpdateCoursePage;
