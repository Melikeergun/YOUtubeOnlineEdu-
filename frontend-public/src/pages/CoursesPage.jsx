import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import courseService from '../services/courseService';
import courseCategoryService from '../services/courseCategoryService';

const CoursesPage = () => {
    const [courses, setCourses] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const [searchParams, setSearchParams] = useSearchParams();
    const selectedCategory = searchParams.get('category');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [coursesRes, categoriesRes] = await Promise.all([
                courseService.getActiveCourses(),
                courseCategoryService.getActiveCategories()
            ]);
            setCourses(Array.isArray(coursesRes) ? coursesRes : []);
            setCategories(Array.isArray(categoriesRes) ? categoriesRes : []);
            setError(null);
        } catch (err) {
            setError('Kurslar yüklenirken bir sorun oluştu.');
        } finally {
            setLoading(false);
        }
    };

    const filteredCourses = courses.filter(course => {
        const matchesCategory = !selectedCategory || selectedCategory === 'all' || Number(selectedCategory) <= 0
            ? true
            : course.courseCategoryId === Number(selectedCategory);
        const matchesSearch = !searchTerm
            ? true
            : course.courseName?.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleCategoryClick = (categoryId) => {
        if (!categoryId || categoryId === 'all') {
            searchParams.delete('category');
            setSearchParams(searchParams);
        } else {
            setSearchParams({ category: categoryId });
        }
    };

    return (
        <div className="courses-page">
            {/* Page Header */}
            <section className="page-hero" style={{
                background: 'linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 100%)',
                padding: '60px 0',
                textAlign: 'center',
                color: '#fff',
                marginBottom: '40px'
            }}>
                <div className="container">
                    <span style={{ color: '#0dcaf0', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>
                        Eğitim Kataloğu
                    </span>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '700', margin: '10px 0 15px' }}>Kurslarımız</h1>
                    <p style={{ opacity: '0.8', maxWidth: '500px', margin: '0 auto' }}>
                        Kendinizi geliştirmek için ihtiyacınız olan tüm kurslar burada.
                    </p>
                </div>
            </section>

            <div className="container">
                {/* Search & Filter Row */}
                <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap', alignItems: 'center' }}>
                    {/* Search box */}
                    <div style={{ flex: '1', minWidth: '200px', position: 'relative' }}>
                        <input
                            type="text"
                            placeholder="Kurs ara..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '12px 16px 12px 42px',
                                borderRadius: '8px',
                                border: '1px solid #dee2e6',
                                fontSize: '0.95rem',
                                outline: 'none',
                                boxSizing: 'border-box'
                            }}
                        />
                        <i className="fa fa-search" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#adb5bd' }}></i>
                    </div>

                    {/* Result count */}
                    <span style={{ color: '#6c757d', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
                        {filteredCourses.length} kurs bulundu
                    </span>
                </div>

                {/* Category Filter Pills */}
                {categories.length > 0 && (
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '32px' }}>
                        <button
                            onClick={() => handleCategoryClick('all')}
                            style={{
                                padding: '8px 18px',
                                borderRadius: '20px',
                                border: '2px solid',
                                borderColor: (!selectedCategory || Number(selectedCategory) <= 0) ? '#0d6efd' : '#dee2e6',
                                backgroundColor: (!selectedCategory || Number(selectedCategory) <= 0) ? '#0d6efd' : 'transparent',
                                color: (!selectedCategory || Number(selectedCategory) <= 0) ? '#fff' : '#6c757d',
                                cursor: 'pointer',
                                fontWeight: '500',
                                fontSize: '0.9rem',
                                transition: 'all 0.2s'
                            }}
                        >
                            Tümü
                        </button>
                        {categories.map(cat => (
                            <button
                                key={cat.courseCategoryId}
                                onClick={() => handleCategoryClick(cat.courseCategoryId)}
                                style={{
                                    padding: '8px 18px',
                                    borderRadius: '20px',
                                    border: '2px solid',
                                    borderColor: Number(selectedCategory) === cat.courseCategoryId ? '#0d6efd' : '#dee2e6',
                                    backgroundColor: Number(selectedCategory) === cat.courseCategoryId ? '#0d6efd' : 'transparent',
                                    color: Number(selectedCategory) === cat.courseCategoryId ? '#fff' : '#6c757d',
                                    cursor: 'pointer',
                                    fontWeight: '500',
                                    fontSize: '0.9rem',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {cat.categoryName}
                            </button>
                        ))}
                    </div>
                )}

                {/* States */}
                {loading && (
                    <div style={{ textAlign: 'center', padding: '80px 0', color: '#6c757d' }}>
                        <i className="fa fa-spinner fa-spin" style={{ fontSize: '2rem', marginBottom: '16px', display: 'block' }}></i>
                        Kurslar yükleniyor...
                    </div>
                )}

                {error && !loading && (
                    <div style={{ textAlign: 'center', padding: '60px 0', color: '#dc3545' }}>
                        <i className="fa fa-exclamation-circle" style={{ fontSize: '2rem', marginBottom: '10px', display: 'block' }}></i>
                        {error}
                    </div>
                )}

                {!loading && !error && filteredCourses.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '80px 0', color: '#6c757d' }}>
                        <i className="fa fa-search" style={{ fontSize: '3rem', marginBottom: '16px', display: 'block', opacity: '0.3' }}></i>
                        <h3 style={{ fontWeight: '600', marginBottom: '8px' }}>Kurs Bulunamadı</h3>
                        <p>Arama kriterlerinize uygun kurs bulunamadı.</p>
                        <button onClick={() => { setSearchTerm(''); handleCategoryClick('all'); }} className="btn btn-outline" style={{ marginTop: '12px' }}>
                            Filtreleri Temizle
                        </button>
                    </div>
                )}

                {/* Course Grid */}
                {!loading && !error && filteredCourses.length > 0 && (
                    <div className="course-grid" style={{ marginBottom: '60px' }}>
                        {filteredCourses.map(item => (
                            <div className="course-card" key={item.courseId}>
                                <div className="course-image-container">
                                    <img
                                        src={item.imageUrl}
                                        alt={item.courseName}
                                        className="course-image"
                                        onError={(e) => { e.target.src = 'https://placehold.co/400x250?text=Kurs'; }}
                                    />
                                    <div className="course-price">
                                        {item.price ? `${item.price} TL` : 'Ücretsiz'}
                                    </div>
                                </div>
                                <div className="course-content">
                                    {item.categoryName && (
                                        <span style={{
                                            fontSize: '0.78rem',
                                            fontWeight: '600',
                                            color: '#0d6efd',
                                            textTransform: 'uppercase',
                                            letterSpacing: '1px',
                                            marginBottom: '6px',
                                            display: 'block'
                                        }}>
                                            {item.categoryName}
                                        </span>
                                    )}
                                    <div className="course-meta">
                                        <span className="rating"><i className="fa fa-star"></i> 5.0</span>
                                        <span className="students"><i className="fa fa-user"></i> Öğrenci</span>
                                    </div>
                                    <h3 className="course-title" title={item.courseName}>{item.courseName}</h3>
                                    <div className="course-footer">
                                        <Link className="btn btn-outline btn-block" to={`/courses/${item.courseId}`}>
                                            Kursu İncele
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CoursesPage;
