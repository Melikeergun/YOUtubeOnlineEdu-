import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import bannerService from '../../services/bannerService';
import { emptyBannerCreateModel } from '../../models/bannerModels';

const BannersPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [form, setForm] = useState(emptyBannerCreateModel);
    const [isEditing, setIsEditing] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchBanners();
    }, []);

    const fetchBanners = async () => {
        try {
            setLoading(true);
            const res = await bannerService.getAll();
            setItems(res || []);
            setError(null);
        } catch (err) {
            setError('Veri çekilirken hata oluştu. Lütfen API bağlantısını kontrol edin.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setSubmitting(true);
            if (isEditing) {
                await bannerService.update(form);
            } else {
                await bannerService.create(form);
            }
            resetForm();
            await fetchBanners();
        } catch (err) {
            alert('İşlem sırasında hata oluştu.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleEdit = (item) => {
        setForm({
            bannerId: item.bannerId,
            title: item.title || '',
            imageUrl: item.imageUrl || ''
        });
        setIsEditing(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bu kaydı silmek istediğinize emin misiniz?')) return;
        try {
            setSubmitting(true);
            await bannerService.remove(id);
            await fetchBanners();
        } catch (err) {
            alert('Silme işlemi başarısız.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleCancelEdit = () => {
        resetForm();
    };

    const resetForm = () => {
        setForm(emptyBannerCreateModel);
        setIsEditing(false);
    };

    return (
        <div className="page-container">
            <PageHeader title="Banner Sayfası" subtitle="Banner içeriklerini yönetin" />

            {error && <div className="error-message">{error}</div>}

            <div className="card">
                <h3>{isEditing ? 'Kayıt Güncelle' : 'Yeni Kayıt Ekle'}</h3>
                <form onSubmit={handleSubmit} style={{ marginTop: '16px' }}>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Başlık</label>
                            <input type="text" name="title" className="form-control" value={form.title} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Görsel URL</label>
                            <input type="text" name="imageUrl" className="form-control" value={form.imageUrl} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary" disabled={submitting}>
                            {submitting ? 'İşlem yapılıyor...' : (isEditing ? 'Güncelle' : 'Kaydet')}
                        </button>
                        {isEditing && (
                            <button type="button" className="btn btn-secondary" disabled={submitting} onClick={handleCancelEdit}>
                                Vazgeç
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="card">
                {loading ? (
                    <div className="loading">Yükleniyor...</div>
                ) : items.length === 0 ? (
                    <div className="empty-state">Kayıt bulunamadı.</div>
                ) : (
                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Görsel</th>
                                    <th>Başlık</th>
                                    <th>İşlemler</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item, index) => (
                                    <tr key={item.bannerId}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <img
                                                src={item.imageUrl}
                                                alt="Banner"
                                                style={{ width: '120px', height: '70px', objectFit: 'cover', borderRadius: '4px' }}
                                            />
                                        </td>
                                        <td>{item.title}</td>
                                        <td>
                                            <button className="btn btn-sm btn-warning" onClick={() => handleEdit(item)} disabled={submitting}>Düzenle</button>
                                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.bannerId)} disabled={submitting}>Sil</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BannersPage;
