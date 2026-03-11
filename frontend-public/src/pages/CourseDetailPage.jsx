import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import courseService from '../services/courseService';

const CourseDetailPage = () => {
    const { id } = useParams();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchCourse();
    }, [id]);

    const fetchCourse = async () => {
        try {
            setLoading(true);
            const res = await courseService.getById(id);
            setCourse(res);
            setError(null);
        } catch (err) {
            setError('Kurs bilgileri yüklenirken bir sorun oluştu.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div style={{ textAlign: 'center', padding: '100px 0', color: '#6c757d' }}>
            <i className="fa fa-spinner fa-spin" style={{ fontSize: '2.5rem', display: 'block', marginBottom: '16px' }}></i>
            Kurs yükleniyor...
        </div>
    );

    if (error || !course) return (
        <div style={{ textAlign: 'center', padding: '100px 20px' }}>
            <i className="fa fa-exclamation-triangle" style={{ fontSize: '3rem', color: '#dc3545', display: 'block', marginBottom: '16px' }}></i>
            <h2 style={{ fontWeight: '700', marginBottom: '8px' }}>Kurs Bulunamadı</h2>
            <p style={{ color: '#6c757d', marginBottom: '24px' }}>{error || 'Bu kurs mevcut değil veya kaldırılmış olabilir.'}</p>
            <Link to="/courses" className="btn btn-primary">← Kurslara Dön</Link>
        </div>
    );

    return (
        <div className="course-detail-page">
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 100%)',
                color: '#fff',
                padding: '60px 0',
            }}>
                <div className="container" style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
                    {/* Text */}
                    <div style={{ flex: '1', minWidth: '280px' }}>
                        {course.categoryName && (
                            <span style={{
                                display: 'inline-block',
                                background: '#0dcaf0',
                                color: '#0d1b2a',
                                padding: '4px 14px',
                                borderRadius: '20px',
                                fontSize: '0.8rem',
                                fontWeight: '700',
                                textTransform: 'uppercase',
                                letterSpacing: '1px',
                                marginBottom: '16px'
                            }}>
                                {course.categoryName}
                            </span>
                        )}
                        <h1 style={{ fontSize: '2.2rem', fontWeight: '700', marginBottom: '20px', lineHeight: '1.3' }}>
                            {course.courseName}
                        </h1>

                        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '24px', opacity: '0.85', fontSize: '0.95rem' }}>
                            <span><i className="fa fa-star" style={{ color: '#ffc107', marginRight: '6px' }}></i>5.0 (2 Değerlendirme)</span>
                            <span><i className="fa fa-users" style={{ color: '#0dcaf0', marginRight: '6px' }}></i>10 Öğrenci</span>
                            <span><i className="fa fa-clock-o" style={{ color: '#0dcaf0', marginRight: '6px' }}></i>Süresiz Erişim</span>
                        </div>

                        <Link to="/courses" style={{ color: '#adb5bd', fontSize: '0.9rem', textDecoration: 'none' }}>
                            ← Tüm Kurslara Dön
                        </Link>
                    </div>

                    {/* Image + Price Card */}
                    <div style={{
                        background: '#fff',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        width: '320px',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                        flexShrink: 0
                    }}>
                        <img
                            src={course.imageUrl}
                            alt={course.courseName}
                            style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }}
                            onError={(e) => { e.target.src = 'https://placehold.co/400x200?text=Kurs+Görseli'; }}
                        />
                        <div style={{ padding: '20px' }}>
                            <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0d1b2a', marginBottom: '16px' }}>
                                {course.price ? `${course.price} TL` : 'Ücretsiz'}
                            </div>
                            <button
                                className="btn btn-primary"
                                style={{ width: '100%', padding: '12px', fontSize: '1rem', fontWeight: '600', marginBottom: '10px' }}
                                onClick={() => alert('Bu özellik yakında eklenecek!')}
                            >
                                <i className="fa fa-shopping-cart" style={{ marginRight: '8px' }}></i>
                                Kursa Kaydol
                            </button>
                            <p style={{ textAlign: 'center', color: '#6c757d', fontSize: '0.82rem', margin: 0 }}>
                                30 gün iade garantisi
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <div className="container" style={{ padding: '50px 20px' }}>
                <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                    {/* Left Column */}
                    <div style={{ flex: '1', minWidth: '280px' }}>
                        {/* Description */}
                        <div style={{
                            border: '1px solid #dee2e6',
                            borderRadius: '12px',
                            padding: '28px',
                            marginBottom: '28px'
                        }}>
                            <h2 style={{ fontWeight: '700', fontSize: '1.3rem', marginBottom: '20px', color: '#0d1b2a' }}>
                                <i className="fa fa-align-left" style={{ color: '#0d6efd', marginRight: '10px' }}></i>
                                Kurs Hakkında
                            </h2>
                            {course.description ? (
                                <p style={{ color: '#495057', lineHeight: '1.8', fontSize: '1rem', whiteSpace: 'pre-wrap' }}>
                                    {course.description}
                                </p>
                            ) : (
                                <p style={{ color: '#adb5bd', fontStyle: 'italic' }}>
                                    Bu kurs için henüz açıklama eklenmemiştir.
                                </p>
                            )}
                        </div>

                        {/* Course Info */}
                        <div style={{
                            border: '1px solid #dee2e6',
                            borderRadius: '12px',
                            padding: '28px',
                        }}>
                            <h2 style={{ fontWeight: '700', fontSize: '1.3rem', marginBottom: '20px', color: '#0d1b2a' }}>
                                <i className="fa fa-info-circle" style={{ color: '#0d6efd', marginRight: '10px' }}></i>
                                Kurs Bilgileri
                            </h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                {[
                                    { icon: 'fa-tag', label: 'Kategori', value: course.categoryName || '—' },
                                    { icon: 'fa-money', label: 'Fiyat', value: course.price ? `${course.price} TL` : 'Ücretsiz' },
                                    { icon: 'fa-globe', label: 'Dil', value: 'Türkçe' },
                                    { icon: 'fa-certificate', label: 'Sertifika', value: 'Var' },
                                    { icon: 'fa-infinity', label: 'Erişim', value: 'Süresiz' },
                                ].map((row, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '10px 0', borderBottom: i < 4 ? '1px solid #f0f0f0' : 'none' }}>
                                        <i className={`fa ${row.icon}`} style={{ color: '#0d6efd', width: '20px', textAlign: 'center' }}></i>
                                        <span style={{ color: '#6c757d', minWidth: '80px', fontSize: '0.9rem' }}>{row.label}</span>
                                        <span style={{ fontWeight: '600', color: '#212529', fontSize: '0.9rem' }}>{row.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Related courses CTA */}
                    <div style={{ width: '280px', flexShrink: 0 }}>
                        <div style={{
                            background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)',
                            borderRadius: '12px',
                            padding: '28px',
                            color: '#fff',
                            textAlign: 'center'
                        }}>
                            <i className="fa fa-graduation-cap" style={{ fontSize: '2.5rem', marginBottom: '16px', display: 'block', opacity: '0.9' }}></i>
                            <h3 style={{ fontWeight: '700', marginBottom: '12px' }}>Hemen Başlayın</h3>
                            <p style={{ opacity: '0.9', fontSize: '0.9rem', marginBottom: '20px' }}>
                                Bu kursa kaydolarak hemen öğrenmeye başlayın.
                            </p>
                            <button
                                className="btn"
                                style={{
                                    background: '#fff',
                                    color: '#0d6efd',
                                    fontWeight: '700',
                                    width: '100%',
                                    padding: '12px'
                                }}
                                onClick={() => alert('Bu özellik yakında eklenecek!')}
                            >
                                Kursa Kaydol
                            </button>
                        </div>

                        <div style={{ marginTop: '20px', padding: '20px', background: '#f8f9fa', borderRadius: '12px' }}>
                            <h4 style={{ fontWeight: '700', marginBottom: '14px', color: '#0d1b2a', fontSize: '1rem' }}>Diğer Kurslara Göz Atın</h4>
                            <Link to="/courses" className="btn btn-outline" style={{ width: '100%', textAlign: 'center', display: 'block' }}>
                                ← Tüm Kurslar
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetailPage;
