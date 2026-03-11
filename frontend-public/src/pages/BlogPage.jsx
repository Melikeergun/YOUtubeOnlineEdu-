import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import blogService from '../services/blogService';

const BlogPage = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            setLoading(true);
            const res = await blogService.getAll();
            setBlogs(Array.isArray(res) ? res : []);
            setError(null);
        } catch (err) {
            setError('Blog yazıları yüklenirken bir sorun oluştu.');
        } finally {
            setLoading(false);
        }
    };

    const filteredBlogs = blogs.filter(blog =>
        !searchTerm || blog.title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        return new Date(dateStr).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    return (
        <div className="blog-page">
            {/* Hero */}
            <section style={{
                background: 'linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 100%)',
                padding: '70px 0',
                textAlign: 'center',
                color: '#fff',
                marginBottom: '60px'
            }}>
                <div className="container">
                    <span style={{
                        display: 'inline-block',
                        background: 'rgba(13,202,240,0.15)',
                        border: '1px solid #0dcaf0',
                        color: '#0dcaf0',
                        padding: '4px 16px', borderRadius: '20px',
                        fontSize: '0.82rem', fontWeight: '700',
                        letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '18px'
                    }}>Haberler & Makaleler</span>
                    <h1 style={{ fontSize: '2.8rem', fontWeight: '800', marginBottom: '16px' }}>Blog</h1>
                    <p style={{ opacity: '0.75', maxWidth: '520px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.7' }}>
                        Eğitim dünyasından en güncel yazıları ve kaynakları burada bulabilirsiniz.
                    </p>
                </div>
            </section>

            <div className="container" style={{ paddingBottom: '80px' }}>
                {/* Search */}
                <div style={{ maxWidth: '500px', margin: '0 auto 48px', position: 'relative' }}>
                    <input
                        type="text"
                        placeholder="Blog yazısı ara..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%', padding: '14px 20px 14px 48px',
                            borderRadius: '30px', border: '2px solid #dee2e6',
                            fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box',
                            transition: 'border-color 0.2s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#0d6efd'}
                        onBlur={(e) => e.target.style.borderColor = '#dee2e6'}
                    />
                    <i className="fa fa-search" style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', color: '#adb5bd', fontSize: '1rem' }}></i>
                </div>

                {/* Loading */}
                {loading && (
                    <div style={{ textAlign: 'center', padding: '80px 0', color: '#6c757d' }}>
                        <i className="fa fa-spinner fa-spin" style={{ fontSize: '2.5rem', display: 'block', marginBottom: '16px' }}></i>
                        Blog yazıları yükleniyor...
                    </div>
                )}

                {error && !loading && (
                    <div style={{ textAlign: 'center', padding: '60px 0', color: '#dc3545' }}>
                        <i className="fa fa-exclamation-circle" style={{ fontSize: '2rem', display: 'block', marginBottom: '10px' }}></i>
                        {error}
                    </div>
                )}

                {!loading && !error && filteredBlogs.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '80px 0', color: '#6c757d' }}>
                        <i className="fa fa-pencil-square-o" style={{ fontSize: '3.5rem', display: 'block', marginBottom: '16px', opacity: '0.3' }}></i>
                        <h3 style={{ fontWeight: '600', marginBottom: '8px' }}>Blog Yazısı Bulunamadı</h3>
                        <p>Admin panelinden blog yazısı eklendiğinde burada görünecek.</p>
                    </div>
                )}

                {/* Blog Grid */}
                {!loading && !error && filteredBlogs.length > 0 && (
                    <>
                        <p style={{ color: '#6c757d', marginBottom: '28px', fontSize: '0.9rem' }}>
                            {filteredBlogs.length} yazı bulundu
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '28px' }}>
                            {filteredBlogs.map((blog, i) => (
                                <article key={blog.blogId || blog.blogID || i} style={{
                                    background: '#fff',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
                                    border: '1px solid #f0f0f0',
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                    display: 'flex', flexDirection: 'column'
                                }}
                                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(0,0,0,0.12)'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.07)'; }}
                                >
                                    {/* Image */}
                                    {blog.imageUrl && (
                                        <div style={{ height: '200px', overflow: 'hidden' }}>
                                            <img
                                                src={blog.imageUrl}
                                                alt={blog.title}
                                                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                                                onError={(e) => { e.target.parentElement.style.display = 'none'; }}
                                            />
                                        </div>
                                    )}

                                    {/* Content */}
                                    <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                        {/* Category + Date */}
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                            {blog.blogCategory?.name && (
                                                <span style={{
                                                    background: '#e7f1ff', color: '#0d6efd',
                                                    padding: '3px 10px', borderRadius: '12px',
                                                    fontSize: '0.78rem', fontWeight: '700'
                                                }}>{blog.blogCategory.name}</span>
                                            )}
                                            <span style={{ color: '#adb5bd', fontSize: '0.82rem' }}>
                                                <i className="fa fa-calendar" style={{ marginRight: '5px' }}></i>
                                                {formatDate(blog.blogDate)}
                                            </span>
                                        </div>

                                        <h3 style={{ fontWeight: '700', fontSize: '1.1rem', color: '#0d1b2a', marginBottom: '12px', lineHeight: '1.4', flex: 1 }}>
                                            {blog.title}
                                        </h3>

                                        {blog.content && (
                                            <p style={{ color: '#6c757d', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '16px' }}>
                                                {blog.content.length > 120 ? blog.content.substring(0, 120) + '...' : blog.content}
                                            </p>
                                        )}

                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                                            <span style={{ color: '#6c757d', fontSize: '0.82rem' }}>
                                                <i className="fa fa-user" style={{ marginRight: '5px', color: '#0d6efd' }}></i>
                                                {blog.writerName || 'Online Edu'}
                                            </span>
                                            <a href="#" style={{
                                                color: '#0d6efd', fontWeight: '600', fontSize: '0.88rem',
                                                textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px'
                                            }}>
                                                Devamını Oku <i className="fa fa-arrow-right"></i>
                                            </a>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default BlogPage;
