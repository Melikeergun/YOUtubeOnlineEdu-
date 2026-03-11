import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import teacherCourseService from '../../services/teacherCourseService';

const getStoredUser = () => {
    try {
        const raw = localStorage.getItem('user');
        return raw ? JSON.parse(raw) : null;
    } catch { return null; }
};

const TeacherCoursesPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const user = getStoredUser();
        if (!user?.id) {
            setError('Kullanıcı bilgisi bulunamadı. Lütfen tekrar giriş yapın.');
            setLoading(false);
            return;
        }
        fetchMyCourses(user.id);
    }, []);

    const fetchMyCourses = async (userId) => {
        setLoading(true);
        try {
            const res = await courseService.getCoursesByTeacher(userId);
            setItems(Array.isArray(res) ? res : []);
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Kurslar yüklenirken bir hata oluştu.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bu kursu silmek istediğinize emin misiniz?')) return;
        try {
            await teacherCourseService.deleteCourse(id);
            setItems(prev => prev.filter(c => c.courseId !== id));
        } catch {
            alert('Silme işlemi başarısız oldu.');
        }
    };

    const reloadUser = () => {
        const user = getStoredUser();
        if (user?.id) fetchMyCourses(user.id);
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h4 className="fw-bold mb-0">Kurslarım</h4>
                    <p className="text-muted mb-0 mt-1" style={{ fontSize: '0.9rem' }}>Sadece size ait kurslar listelenmektedir.</p>
                </div>
                <Link to="/teacher/my-courses/create" className="btn btn-primary">
                    <i className="fa fa-plus me-2"></i> Yeni Kurs Ekle
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger py-2">
                    <i className="fa fa-exclamation-circle me-2"></i> {error}
                </div>
            )}

            <div className="card shadow-sm border-0">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="ps-4" style={{ width: 40 }}>#</th>
                                    <th style={{ width: 80 }}>Resim</th>
                                    <th>Kursun Adı</th>
                                    <th>Kategori</th>
                                    <th>Fiyat</th>
                                    <th className="text-end pe-4">İşlemler</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-5 text-muted">
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Yükleniyor...
                                        </td>
                                    </tr>
                                ) : items.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-5 text-muted">
                                            <i className="fa fa-folder-open fa-2x d-block mb-2 opacity-50"></i>
                                            Henüz hiç kursunuz yok.
                                        </td>
                                    </tr>
                                ) : (
                                    items.map((course, index) => (
                                        <tr key={course.courseId}>
                                            <td className="ps-4">{index + 1}</td>
                                            <td>
                                                {course.imageUrl ? (
                                                    <img src={course.imageUrl} alt={course.courseName}
                                                        style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }} />
                                                ) : (
                                                    <div style={{ width: 60, height: 40, backgroundColor: '#e9ecef', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                        <i className="fa fa-image text-muted" style={{ fontSize: 18 }}></i>
                                                    </div>
                                                )}
                                            </td>
                                            <td className="fw-medium align-middle">{course.courseName}</td>
                                            <td className="align-middle">
                                                {course.categoryName || <span className="text-muted fst-italic">-</span>}
                                            </td>
                                            <td className="align-middle">
                                                {course.price != null ? `${Number(course.price).toFixed(2)} TL` : '-'}
                                            </td>
                                            <td className="text-end pe-4 align-middle">
                                                <Link to={`/teacher/my-courses/edit/${course.courseId}`}
                                                    className="btn btn-sm btn-outline-primary me-2">
                                                    <i className="fa fa-edit"></i> Güncelle
                                                </Link>
                                                <button className="btn btn-sm btn-outline-danger"
                                                    onClick={() => handleDelete(course.courseId)}>
                                                    <i className="fa fa-trash"></i> Sil
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherCoursesPage;
