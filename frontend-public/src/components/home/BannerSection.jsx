import React, { useState, useEffect } from 'react';
import bannerService from '../../services/bannerService';

const BannerSection = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        fetchBanners();
    }, []);

    // Auto-slide effect
    useEffect(() => {
        if (items.length <= 1) return;

        const interval = setInterval(() => {
            setActiveIndex((current) => (current === items.length - 1 ? 0 : current + 1));
        }, 5000); // 5 seconds per slide

        return () => clearInterval(interval);
    }, [items]);

    const fetchBanners = async () => {
        try {
            setLoading(true);
            const res = await bannerService.getAll();
            setItems(res || []);
            setError(null);
        } catch (err) {
            setError('Banner yüklenirken bir sorun oluştu. Lütfen API bağlantısını kontrol ediniz.');
        } finally {
            setLoading(false);
        }
    };

    const nextSlide = () => {
        setActiveIndex((current) => (current === items.length - 1 ? 0 : current + 1));
    };

    const prevSlide = () => {
        setActiveIndex((current) => (current === 0 ? items.length - 1 : current - 1));
    };

    if (loading) return <div className="banner-section"><div className="loading-state">Yükleniyor...</div></div>;
    if (error) return <div className="banner-section"><div className="error-state">{error}</div></div>;
    if (!items || items.length === 0) return <div className="banner-section"><div className="empty-state">Banner verisi bulunamadı.</div></div>;

    const activeBanner = items[activeIndex];

    return (
        <section className="banner-section">
            <div className="single-banner">
                <img src={activeBanner.imageUrl} alt={activeBanner.title} className="banner-image slide-animation" key={activeBanner.bannerId} />
                <div className="banner-content">
                    <p style={{ color: '#0dcaf0', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px' }}>
                        Popüler Çevrimiçi Kurslar
                    </p>
                    <h1 className="slide-content-animation" key={`title-${activeBanner.bannerId}`}>{activeBanner.title}</h1>
                    <a href="#courses" className="btn btn-primary" style={{ marginTop: '20px' }}>Eğitimlere Göz At</a>
                </div>
            </div>

            {items.length > 1 && (
                <>
                    <button className="slider-btn prev-btn" onClick={prevSlide}>&#10094;</button>
                    <button className="slider-btn next-btn" onClick={nextSlide}>&#10095;</button>

                    <div className="slider-indicators">
                        {items.map((_, index) => (
                            <span
                                key={index}
                                className={`indicator ${index === activeIndex ? 'active' : ''}`}
                                onClick={() => setActiveIndex(index)}
                            ></span>
                        ))}
                    </div>
                </>
            )}
        </section>
    );
};

export default BannerSection;
