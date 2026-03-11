import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import teacherBlogService from '../../services/teacherBlogService';

const getStoredUser = () => {
    try {
        const raw = localStorage.getItem('user');
        return raw ? JSON.parse(raw) : null;
    } catch { return null; }
};

const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    try {
        return new Date(dateStr).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' });
    } catch { return dateStr; }
};

const TeacherBlogsPage = () => {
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
        fetchMyBlogs(user.id);
    }, []);

    const fetchMyBlogs = async (writerId) => {
        setLoading(true);
        try {
            const res = await teacherBlogService.getMyBlogs(writerId);
            setItems(Array.isArray(res) ? res : []);
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Bloglar yüklenirken bir hata oluştu.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h4 className="fw-bold mb-0">Bloglarım</h4>
                    <p className="text-muted mb-0 mt-1" style={{ fontSize: '0.9rem' }}>
                        Sadece size ait blog yazıları listelenmektedir.
                    </p>
                </div>
                <Link to="/teacher/blogs/create" className="btn btn-primary">
                    <i className="fa fa-plus me-2"></i> Yeni Blog Ekle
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
                                    <th>Blog Başlığı</th>
                                    <th>Tarih</th>
                                    <th>Kategori</th>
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
                                            <i className="fa fa-pencil fa-2x d-block mb-2 opacity-50"></i>
                                            Henüz hiç blog yazınız yok.
                                        </td>
                                    </tr>
                                ) : (
                                    items.map((blog, index) => (
                                        <tr key={blog.blogId}>
                                            <td className="ps-4">{index + 1}</td>
                                            <td>
                                                {blog.imageUrl ? (
                                                    <img
                                                        src={blog.imageUrl}
                                                        alt={blog.title}
                                                        style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }}
                                                    />
                                                ) : (
                                                    <div style={{ width: 60, height: 40, backgroundColor: '#e9ecef', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                        <i className="fa fa-image text-muted" style={{ fontSize: 18 }}></i>
                                                    </div>
                                                )}
                                            </td>
                                            <td className="fw-medium align-middle">{blog.title}</td>
                                            <td className="align-middle text-muted" style={{ fontSize: '0.875rem' }}>
                                                {formatDate(blog.blogDate)}
                                            </td>
                                            <td className="align-middle text-muted">
                                                {/* Category name will be shown here when relation is included in a future iteration */}
                                                {blog.blogCategory?.name || blog.blogCategory?.categoryName || (blog.blogCategoryId ? `Kategori #${blog.blogCategoryId}` : '-')}
                                            </td>
                                            <td className="text-end pe-4 align-middle">
                                                <Link
                                                    to={`/teacher/blogs/edit/${blog.blogId}`}
                                                    className="btn btn-sm btn-outline-primary me-2"
                                                >
                                                    <i className="fa fa-edit"></i> Güncelle
                                                </Link>
                                                <button
                                                    className="btn btn-sm btn-outline-secondary"
                                                    onClick={() => alert('Blog silme özelliği yakında eklenecektir.')}
                                                >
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

            <div className="mt-3 text-muted" style={{ fontSize: '0.8rem' }}>
                <i className="fa fa-info-circle me-1"></i>
                Kategori adı için blog-kategori ilişkisi ilerleyen aşamada Include ile genişletilecektir.
            </div>
        </div>
    );
};

export default TeacherBlogsPage;
