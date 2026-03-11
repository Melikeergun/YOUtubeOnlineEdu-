import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import courseService from '../../services/courseService';

const HomePopularCoursesSection = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchActiveCourses();
    }, []);

    const fetchActiveCourses = async () => {
        try {
            setLoading(true);
            const res = await courseService.getActiveCourses();
            setItems(res || []);
            setError(null);
        } catch (err) {
            setError('Kurslar yüklenirken bir sorun oluştu. Lütfen bağlantınızı kontrol ediniz.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="popular-courses-section"><div className="loading-state">Yükleniyor...</div></div>;
    if (error) return <div className="popular-courses-section"><div className="error-state">{error}</div></div>;
    if (!items || items.length === 0) return <div className="popular-courses-section"><div className="empty-state">Kurs bulunamadı.</div></div>;

    // Yalnızca 3 kurs göster.
    const visibleItems = items.slice(0, 3);

    return (
        <section className="popular-courses-section">
            <div className="container">
                <div className="section-header text-center">
                    <span className="subtitle">En Popüler Kurslarımız</span>
                    <h2>Popüler Kurslarımıza Göz Atın</h2>
                </div>

                <div className="course-grid">
                    {visibleItems.map((item) => (
                        <div className="course-card" key={item.courseId}>
                            <div className="course-image-container">
                                <img src={item.imageUrl} alt={item.courseName} className="course-image" />
                                <div className="course-price">
                                    {item.price ? `${item.price} TL` : 'Ücretsiz'}
                                </div>
                            </div>
                            <div className="course-content">
                                <div className="course-meta">
                                    <span className="rating"><i className="fa fa-star"></i> 5.0 (2  Değerlendirme)</span>
                                    <span className="students"><i className="fa fa-user"></i> 10 Öğrenci</span>
                                </div>
                                <h3 className="course-title" title={item.courseName}>{item.courseName}</h3>

                                <div className="course-footer">
                                    <Link className="btn btn-outline btn-block" to={`/courses/${item.courseId}`}>Kursu İncele</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="section-footer text-center" style={{ marginTop: '50px' }}>
                    <Link to="/courses" className="btn btn-primary" style={{ padding: '12px 30px', fontSize: '1.1rem' }}>Tüm Kurslara Göz Atın</Link>
                </div>
            </div>
        </section>
    );
};

export default HomePopularCoursesSection;
