import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import courseCategoryService from '../../services/courseCategoryService';

const HomeCourseCategoriesSection = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchActiveCategories();
    }, []);

    const fetchActiveCategories = async () => {
        try {
            setLoading(true);
            const res = await courseCategoryService.getActiveCategories();
            setItems(res || []);
            setError(null);
        } catch (err) {
            setError('Kategoriler yüklenirken bir sorun oluştu. Lütfen bağlantınızı kontrol ediniz.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="categories-section"><div className="loading-state">Yükleniyor...</div></div>;
    if (error) return <div className="categories-section"><div className="error-state">{error}</div></div>;
    if (!items || items.length === 0) return <div className="categories-section"><div className="empty-state">Kategori bulunamadı.</div></div>;

    const truncateDescription = (text) => {
        if (!text) return "";
        return text.length > 100 ? text.substring(0, 100) + "..." : text;
    };

    return (
        <section className="categories-section">
            <div className="container">
                <div className="section-header text-center">
                    <span className="subtitle">Kurs Kategorilerimiz</span>
                    <h2>Popüler Kategorilere Göz Atın</h2>
                </div>

                <div className="category-grid">
                    {items.map((item) => (
                        <div className="category-card" key={item.courseCategoryId}>
                            <div className="category-icon">
                                <i className={item.icon ? item.icon : "fa fa-folder-open"}></i>
                            </div>
                            <div className="category-content">
                                <h3>{item.categoryName}</h3>
                                <p>{truncateDescription(item.description)}</p>
                                <Link to={`/courses?category=${item.courseCategoryId}`} className="category-link">Kursları İnceleyin &rarr;</Link>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="section-footer text-center" style={{ marginTop: '40px' }}>
                    <Link to="/courses" className="btn btn-outline" style={{ padding: '12px 30px', fontSize: '1.1rem' }}>Tüm Kurslara Göz Atın</Link>
                </div>
            </div>
        </section>
    );
};

export default HomeCourseCategoriesSection;
