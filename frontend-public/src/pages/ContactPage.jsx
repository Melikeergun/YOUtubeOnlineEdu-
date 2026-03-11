import React, { useState, useEffect } from 'react';
import contactService from '../services/contactService';
import axiosClient from '../api/axiosClient';

const ContactPage = () => {
    const [contactInfo, setContactInfo] = useState(null);
    const [loadingContact, setLoadingContact] = useState(true);

    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);
    const [sendError, setSendError] = useState(null);

    useEffect(() => {
        fetchContact();
    }, []);

    const fetchContact = async () => {
        try {
            setLoadingContact(true);
            const res = await contactService.getAll();
            const data = Array.isArray(res) ? res[0] : res;
            setContactInfo(data || null);
        } catch (err) {
            // Contact info fetch failed - still show the form
        } finally {
            setLoadingContact(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) {
            setSendError('Lütfen zorunlu alanları doldurun.');
            return;
        }
        try {
            setSending(true);
            setSendError(null);
            await axiosClient.post('/Messages', {
                name: form.name,
                email: form.email,
                subject: form.subject,
                message: form.message,
            });
            setSent(true);
            setForm({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            setSendError('Mesajınız gönderilemedi. Lütfen tekrar deneyin.');
        } finally {
            setSending(false);
        }
    };

    const inputStyle = {
        width: '100%', padding: '12px 16px',
        border: '1px solid #dee2e6', borderRadius: '8px',
        fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box',
        transition: 'border-color 0.2s, box-shadow 0.2s'
    };

    return (
        <div className="contact-page">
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
                    }}>Bizimle İletişime Geçin</span>
                    <h1 style={{ fontSize: '2.8rem', fontWeight: '800', marginBottom: '16px' }}>İletişim</h1>
                    <p style={{ opacity: '0.75', maxWidth: '520px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.7' }}>
                        Sorularınız için bize ulaşabilirsiniz. En kısa sürede geri döneceğiz.
                    </p>
                </div>
            </section>

            <div className="container" style={{ paddingBottom: '80px' }}>
                <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'flex-start' }}>

                    {/* Left: Contact Info */}
                    <div style={{ width: '300px', flexShrink: 0 }}>
                        <h2 style={{ fontWeight: '700', fontSize: '1.5rem', color: '#0d1b2a', marginBottom: '24px' }}>
                            İletişim Bilgileri
                        </h2>

                        {loadingContact ? (
                            <div style={{ color: '#6c757d' }}>
                                <i className="fa fa-spinner fa-spin" style={{ marginRight: '8px' }}></i>
                                Yükleniyor...
                            </div>
                        ) : contactInfo ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {contactInfo.address && (
                                    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                        <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#e7f1ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                            <i className="fa fa-map-marker" style={{ color: '#0d6efd', fontSize: '1.2rem' }}></i>
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: '700', color: '#0d1b2a', marginBottom: '4px', fontSize: '0.9rem' }}>Adres</p>
                                            <p style={{ color: '#6c757d', fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>{contactInfo.address}</p>
                                        </div>
                                    </div>
                                )}

                                {contactInfo.phone && (
                                    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                        <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#e8f5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                            <i className="fa fa-phone" style={{ color: '#198754', fontSize: '1.2rem' }}></i>
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: '700', color: '#0d1b2a', marginBottom: '4px', fontSize: '0.9rem' }}>Telefon</p>
                                            <a href={`tel:${contactInfo.phone}`} style={{ color: '#6c757d', fontSize: '0.9rem', textDecoration: 'none' }}>{contactInfo.phone}</a>
                                        </div>
                                    </div>
                                )}

                                {contactInfo.email && (
                                    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                        <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#fff3e0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                            <i className="fa fa-envelope" style={{ color: '#fd7e14', fontSize: '1.1rem' }}></i>
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: '700', color: '#0d1b2a', marginBottom: '4px', fontSize: '0.9rem' }}>E-posta</p>
                                            <a href={`mailto:${contactInfo.email}`} style={{ color: '#6c757d', fontSize: '0.9rem', textDecoration: 'none' }}>{contactInfo.email}</a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <p style={{ color: '#adb5bd', fontStyle: 'italic', fontSize: '0.9rem' }}>
                                Admin panelinden iletişim bilgileri eklendiğinde burada görünecek.
                            </p>
                        )}

                        {/* Map */}
                        {contactInfo?.mapUrl && (
                            <div style={{ marginTop: '28px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
                                <iframe
                                    src={contactInfo.mapUrl}
                                    width="100%"
                                    height="220"
                                    style={{ border: 0, display: 'block' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    title="Konum"
                                ></iframe>
                            </div>
                        )}
                    </div>

                    {/* Right: Message Form */}
                    <div style={{ flex: 1, minWidth: '280px' }}>
                        <div style={{
                            background: '#fff',
                            borderRadius: '16px',
                            padding: '36px',
                            boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
                            border: '1px solid #f0f0f0'
                        }}>
                            <h2 style={{ fontWeight: '700', fontSize: '1.5rem', color: '#0d1b2a', marginBottom: '24px' }}>
                                Mesaj Gönderin
                            </h2>

                            {sent ? (
                                <div style={{
                                    textAlign: 'center', padding: '48px 24px',
                                    background: '#f0fdf4', borderRadius: '12px',
                                    border: '1px solid #bbf7d0'
                                }}>
                                    <i className="fa fa-check-circle" style={{ fontSize: '3rem', color: '#198754', display: 'block', marginBottom: '16px' }}></i>
                                    <h3 style={{ color: '#198754', fontWeight: '700', marginBottom: '8px' }}>Mesajınız Gönderildi!</h3>
                                    <p style={{ color: '#6c757d', marginBottom: '20px' }}>En kısa sürede sizinle iletişime geçeceğiz.</p>
                                    <button
                                        onClick={() => setSent(false)}
                                        style={{ padding: '10px 24px', background: '#198754', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}
                                    >
                                        Yeni Mesaj Gönder
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                                        <div style={{ flex: 1, minWidth: '140px' }}>
                                            <label style={{ display: 'block', fontWeight: '600', fontSize: '0.88rem', color: '#495057', marginBottom: '6px' }}>
                                                Ad Soyad *
                                            </label>
                                            <input name="name" value={form.name} onChange={handleChange} required placeholder="Adınız Soyadınız" style={inputStyle}
                                                onFocus={(e) => { e.target.style.borderColor = '#0d6efd'; e.target.style.boxShadow = '0 0 0 3px rgba(13,110,253,0.1)'; }}
                                                onBlur={(e) => { e.target.style.borderColor = '#dee2e6'; e.target.style.boxShadow = 'none'; }}
                                            />
                                        </div>
                                        <div style={{ flex: 1, minWidth: '140px' }}>
                                            <label style={{ display: 'block', fontWeight: '600', fontSize: '0.88rem', color: '#495057', marginBottom: '6px' }}>
                                                E-posta *
                                            </label>
                                            <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="ornek@mail.com" style={inputStyle}
                                                onFocus={(e) => { e.target.style.borderColor = '#0d6efd'; e.target.style.boxShadow = '0 0 0 3px rgba(13,110,253,0.1)'; }}
                                                onBlur={(e) => { e.target.style.borderColor = '#dee2e6'; e.target.style.boxShadow = 'none'; }}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontWeight: '600', fontSize: '0.88rem', color: '#495057', marginBottom: '6px' }}>Konu</label>
                                        <input name="subject" value={form.subject} onChange={handleChange} placeholder="Mesajınızın konusu" style={inputStyle}
                                            onFocus={(e) => { e.target.style.borderColor = '#0d6efd'; e.target.style.boxShadow = '0 0 0 3px rgba(13,110,253,0.1)'; }}
                                            onBlur={(e) => { e.target.style.borderColor = '#dee2e6'; e.target.style.boxShadow = 'none'; }}
                                        />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontWeight: '600', fontSize: '0.88rem', color: '#495057', marginBottom: '6px' }}>Mesaj *</label>
                                        <textarea name="message" value={form.message} onChange={handleChange} required rows="5"
                                            placeholder="Mesajınızı buraya yazın..."
                                            style={{ ...inputStyle, resize: 'vertical' }}
                                            onFocus={(e) => { e.target.style.borderColor = '#0d6efd'; e.target.style.boxShadow = '0 0 0 3px rgba(13,110,253,0.1)'; }}
                                            onBlur={(e) => { e.target.style.borderColor = '#dee2e6'; e.target.style.boxShadow = 'none'; }}
                                        />
                                    </div>

                                    {sendError && (
                                        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '12px 16px', color: '#dc2626', fontSize: '0.88rem' }}>
                                            <i className="fa fa-exclamation-circle" style={{ marginRight: '8px' }}></i>
                                            {sendError}
                                        </div>
                                    )}

                                    <button type="submit" disabled={sending} style={{
                                        padding: '14px 28px',
                                        background: sending ? '#6c757d' : 'linear-gradient(135deg, #0d6efd, #0dcaf0)',
                                        color: '#fff', border: 'none', borderRadius: '10px',
                                        fontWeight: '700', fontSize: '1rem', cursor: sending ? 'not-allowed' : 'pointer',
                                        transition: 'opacity 0.2s, transform 0.1s',
                                        width: '100%'
                                    }}
                                        onMouseEnter={(e) => { if (!sending) e.currentTarget.style.opacity = '0.9'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
                                    >
                                        {sending ? (
                                            <><i className="fa fa-spinner fa-spin" style={{ marginRight: '8px' }}></i>Gönderiliyor...</>
                                        ) : (
                                            <><i className="fa fa-paper-plane" style={{ marginRight: '8px' }}></i>Mesaj Gönder</>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
