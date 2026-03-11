import React, { useState, useEffect } from 'react';
import aboutService from '../services/aboutService';

const AboutPage = () => {
    const [about, setAbout] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchAbout();
    }, []);

    const fetchAbout = async () => {
        try {
            setLoading(true);
            const res = await aboutService.getAll();
            // API returns array - take the first item (admin adds one record)
            const data = Array.isArray(res) ? res[0] : res;
            setAbout(data || null);
            setError(null);
        } catch (err) {
            setError('Hakkımızda bilgileri yüklenemedi.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div style={{ textAlign: 'center', padding: '100px 0', color: '#6c757d' }}>
            <i className="fa fa-spinner fa-spin" style={{ fontSize: '2.5rem', display: 'block', marginBottom: '16px' }}></i>
            Yükleniyor...
        </div>
    );

    if (error || !about) return (
        <div style={{ textAlign: 'center', padding: '100px 20px', color: '#6c757d' }}>
            <i className="fa fa-info-circle" style={{ fontSize: '3rem', display: 'block', marginBottom: '16px', opacity: '0.4' }}></i>
            <h2 style={{ fontWeight: '600', marginBottom: '8px' }}>İçerik Bulunamadı</h2>
            <p>Hakkımızda sayfası henüz düzenlenmemiştir.</p>
        </div>
    );

    const highlights = [about.item1, about.item2, about.item3, about.item4].filter(Boolean);

    return (
        <div className="about-page">
            {/* Hero Banner */}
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
                        padding: '4px 16px',
                        borderRadius: '20px',
                        fontSize: '0.82rem',
                        fontWeight: '700',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        marginBottom: '18px'
                    }}>Biz Kimiz?</span>
                    <h1 style={{ fontSize: '2.8rem', fontWeight: '800', margin: '0 auto 16px', maxWidth: '600px', lineHeight: '1.2' }}>
                        Hakkımızda
                    </h1>
                    <p style={{ opacity: '0.75', maxWidth: '520px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.7' }}>
                        Online eğitim deneyimini daha erişilebilir ve etkili hale getirmek için buradayız.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <div className="container" style={{ paddingBottom: '80px' }}>

                {/* Images + Description Row */}
                <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '60px' }}>
                    {/* Images */}
                    {(about.imageUrl1 || about.imageUrl2) && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: '0 0 auto', width: '280px' }}>
                            {about.imageUrl1 && (
                                <img
                                    src={about.imageUrl1}
                                    alt="Hakkımızda 1"
                                    style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}
                                    onError={(e) => { e.target.style.display = 'none'; }}
                                />
                            )}
                            {about.imageUrl2 && (
                                <img
                                    src={about.imageUrl2}
                                    alt="Hakkımızda 2"
                                    style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}
                                    onError={(e) => { e.target.style.display = 'none'; }}
                                />
                            )}
                        </div>
                    )}

                    {/* Description */}
                    <div style={{ flex: '1', minWidth: '260px' }}>
                        <h2 style={{ fontSize: '1.9rem', fontWeight: '700', color: '#0d1b2a', marginBottom: '20px', lineHeight: '1.3' }}>
                            Misyonumuz ve Vizyonumuz
                        </h2>
                        {about.description && (
                            <p style={{ color: '#495057', lineHeight: '1.9', fontSize: '1.05rem', whiteSpace: 'pre-wrap' }}>
                                {about.description}
                            </p>
                        )}
                    </div>
                </div>

                {/* Feature Highlights */}
                {highlights.length > 0 && (
                    <div>
                        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                            <span style={{ color: '#0dcaf0', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem' }}>
                                Neden Biz?
                            </span>
                            <h2 style={{ fontSize: '1.9rem', fontWeight: '700', color: '#0d1b2a', marginTop: '8px' }}>
                                Öne Çıkan Özelliklerimiz
                            </h2>
                        </div>
                        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                            {highlights.map((item, i) => {
                                const icons = ['fa-graduation-cap', 'fa-users', 'fa-certificate', 'fa-clock-o'];
                                const colors = ['#0d6efd', '#198754', '#fd7e14', '#dc3545'];
                                return (
                                    <div key={i} style={{
                                        flex: '1',
                                        minWidth: '200px',
                                        background: '#fff',
                                        border: '1px solid #f0f0f0',
                                        borderRadius: '12px',
                                        padding: '28px 24px',
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                                        textAlign: 'center',
                                        transition: 'transform 0.2s, box-shadow 0.2s',
                                    }}
                                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.12)'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)'; }}
                                    >
                                        <div style={{
                                            width: '56px', height: '56px', borderRadius: '50%',
                                            background: colors[i] + '1a',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            margin: '0 auto 16px'
                                        }}>
                                            <i className={`fa ${icons[i]}`} style={{ fontSize: '1.4rem', color: colors[i] }}></i>
                                        </div>
                                        <p style={{ color: '#212529', fontWeight: '600', fontSize: '1rem', margin: 0, lineHeight: '1.5' }}>
                                            {item}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* CTA */}
                <div style={{
                    marginTop: '60px',
                    background: 'linear-gradient(135deg, #0d6efd 0%, #0dcaf0 100%)',
                    borderRadius: '16px',
                    padding: '50px 40px',
                    textAlign: 'center',
                    color: '#fff'
                }}>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '14px' }}>
                        Öğrenmeye Başlamaya Hazır mısınız?
                    </h2>
                    <p style={{ opacity: '0.9', maxWidth: '480px', margin: '0 auto 28px', fontSize: '1.05rem' }}>
                        Binlerce öğrenciyle birlikte kendinizi geliştirin.
                    </p>
                    <a href="/courses" className="btn" style={{
                        background: '#fff', color: '#0d6efd', fontWeight: '700',
                        padding: '13px 32px', borderRadius: '8px', fontSize: '1rem'
                    }}>
                        Kursları Keşfet
                    </a>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
