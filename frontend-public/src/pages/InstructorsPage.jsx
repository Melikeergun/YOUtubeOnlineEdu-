import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import userService from '../services/userService';

const InstructorsPage = () => {
    const [instructors, setInstructors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchInstructors();
    }, []);

    const fetchInstructors = async () => {
        try {
            setLoading(true);
            const res = await userService.getTeachers();
            setInstructors(Array.isArray(res) ? res : []);
            setError(null);
        } catch (err) {
            setError('Eğitmenler yüklenirken bir sorun oluştu.');
        } finally {
            setLoading(false);
        }
    };

    const getInitials = (firstName, lastName) => {
        const f = firstName ? firstName[0] : '';
        const l = lastName ? lastName[0] : '';
        return (f + l).toUpperCase() || '?';
    };

    const avatarColors = ['#0d6efd', '#198754', '#dc3545', '#fd7e14', '#6f42c1', '#0dcaf0', '#d63384'];

    return (
        <div className="instructors-page">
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
                        padding: '4px 16px',
                        borderRadius: '20px',
                        fontSize: '0.82rem',
                        fontWeight: '700',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        marginBottom: '18px'
                    }}>Uzman Kadromuz</span>
                    <h1 style={{ fontSize: '2.8rem', fontWeight: '800', marginBottom: '16px' }}>
                        Eğitmenlerimiz
                    </h1>
                    <p style={{ opacity: '0.75', maxWidth: '520px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.7' }}>
                        Alanında uzman eğitmenlerimizle birlikte öğrenin ve kariyerinizi ilerletin.
                    </p>
                </div>
            </section>

            <div className="container" style={{ paddingBottom: '80px' }}>
                {/* Loading */}
                {loading && (
                    <div style={{ textAlign: 'center', padding: '80px 0', color: '#6c757d' }}>
                        <i className="fa fa-spinner fa-spin" style={{ fontSize: '2.5rem', display: 'block', marginBottom: '16px' }}></i>
                        Eğitmenler yükleniyor...
                    </div>
                )}

                {/* Error */}
                {error && !loading && (
                    <div style={{ textAlign: 'center', padding: '60px 0', color: '#dc3545' }}>
                        <i className="fa fa-exclamation-circle" style={{ fontSize: '2rem', display: 'block', marginBottom: '12px' }}></i>
                        {error}
                    </div>
                )}

                {/* Empty */}
                {!loading && !error && instructors.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '80px 0', color: '#6c757d' }}>
                        <i className="fa fa-users" style={{ fontSize: '3.5rem', display: 'block', marginBottom: '16px', opacity: '0.3' }}></i>
                        <h2 style={{ fontWeight: '700', marginBottom: '8px' }}>Henüz Eğitmen Yok</h2>
                        <p>Admin panelinden kullanıcılara "Teacher" rolü atanınca burada görünecekler.</p>
                    </div>
                )}

                {/* Instructor Grid */}
                {!loading && !error && instructors.length > 0 && (
                    <>
                        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                            <span style={{ color: '#0dcaf0', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem' }}>
                                Ekibimiz
                            </span>
                            <h2 style={{ fontSize: '1.9rem', fontWeight: '700', color: '#0d1b2a', marginTop: '8px' }}>
                                {instructors.length} Uzman Eğitmen
                            </h2>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '28px', marginBottom: '60px' }}>
                            {instructors.map((instructor, i) => {
                                const color = avatarColors[i % avatarColors.length];
                                const fullName = [instructor.firstName, instructor.lastName].filter(Boolean).join(' ') || instructor.userName;
                                return (
                                    <div
                                        key={instructor.id}
                                        style={{
                                            background: '#fff',
                                            borderRadius: '16px',
                                            padding: '32px 24px',
                                            textAlign: 'center',
                                            boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
                                            border: '1px solid #f0f0f0',
                                            transition: 'transform 0.2s, box-shadow 0.2s',
                                        }}
                                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.13)'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.07)'; }}
                                    >
                                        {/* Avatar */}
                                        <div style={{
                                            width: '80px', height: '80px', borderRadius: '50%',
                                            background: color,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            margin: '0 auto 20px',
                                            fontSize: '1.8rem', fontWeight: '800', color: '#fff',
                                            boxShadow: `0 6px 20px ${color}55`
                                        }}>
                                            {getInitials(instructor.firstName, instructor.lastName)}
                                        </div>

                                        <h3 style={{ fontWeight: '700', fontSize: '1.1rem', color: '#0d1b2a', marginBottom: '4px' }}>
                                            {fullName}
                                        </h3>

                                        <p style={{ color: '#0d6efd', fontSize: '0.85rem', fontWeight: '600', marginBottom: '12px' }}>
                                            Eğitmen
                                        </p>

                                        {instructor.email && (
                                            <p style={{ color: '#6c757d', fontSize: '0.83rem', marginBottom: '16px' }}>
                                                <i className="fa fa-envelope" style={{ marginRight: '6px' }}></i>
                                                {instructor.email}
                                            </p>
                                        )}

                                        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '16px' }}>
                                            <span style={{ background: '#f8f9fa', color: '#495057', fontSize: '0.8rem', padding: '4px 12px', borderRadius: '20px', fontWeight: '600' }}>
                                                <i className="fa fa-star" style={{ color: '#ffc107', marginRight: '4px' }}></i> 5.0
                                            </span>
                                            <span style={{ background: '#f8f9fa', color: '#495057', fontSize: '0.8rem', padding: '4px 12px', borderRadius: '20px', fontWeight: '600' }}>
                                                <i className="fa fa-book" style={{ color: '#0d6efd', marginRight: '4px' }}></i> Kurslar
                                            </span>
                                        </div>

                                        <Link
                                            to={`/courses`}
                                            style={{
                                                display: 'inline-block',
                                                padding: '9px 20px',
                                                borderRadius: '8px',
                                                border: `2px solid ${color}`,
                                                color: color,
                                                fontWeight: '600',
                                                fontSize: '0.9rem',
                                                textDecoration: 'none',
                                                transition: 'all 0.2s',
                                            }}
                                            onMouseEnter={(e) => { e.currentTarget.style.background = color; e.currentTarget.style.color = '#fff'; }}
                                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = color; }}
                                        >
                                            Kursları İncele
                                        </Link>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}

                {/* CTA */}
                <div style={{
                    background: 'linear-gradient(135deg, #0d6efd 0%, #0dcaf0 100%)',
                    borderRadius: '16px',
                    padding: '50px 40px',
                    textAlign: 'center',
                    color: '#fff'
                }}>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '14px' }}>Siz de Eğitmen Olmak İster misiniz?</h2>
                    <p style={{ opacity: '0.9', maxWidth: '480px', margin: '0 auto 28px', fontSize: '1.05rem' }}>
                        Bilginizi paylaşın, binlerce öğrenciye ulaşın.
                    </p>
                    <Link to="/register" className="btn" style={{
                        background: '#fff', color: '#0d6efd', fontWeight: '700',
                        padding: '13px 32px', borderRadius: '8px', fontSize: '1rem'
                    }}>
                        Hemen Kayıt Ol
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default InstructorsPage;
