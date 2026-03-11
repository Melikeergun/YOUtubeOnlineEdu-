import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import { aboutService } from '../../services/aboutService';
import { emptyAboutCreateModel } from '../../models/aboutModels';

const AboutPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [form, setForm] = useState(emptyAboutCreateModel);
    const [isEditing, setIsEditing] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchAbouts();
    }, []);

    const fetchAbouts = async () => {
        try {
            setLoading(true);
            const res = await aboutService.getAll();
            setItems(Array.isArray(res) ? res : []);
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
                await aboutService.update(form);
            } else {
                await aboutService.create(form);
            }
            resetForm();
            await fetchAbouts();
        } catch (err) {
            alert('İşlem sırasında hata oluştu.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleEdit = (item) => {
        setForm({
            aboutId: item.aboutId,
            description: item.description || '',
            imageUrl1: item.imageUrl1 || '',
            imageUrl2: item.imageUrl2 || '',
            item1: item.item1 || '',
            item2: item.item2 || '',
            item3: item.item3 || '',
            item4: item.item4 || ''
        });
        setIsEditing(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bu kaydı silmek istediğinize emin misiniz?')) return;
        try {
            setSubmitting(true);
            await aboutService.remove(id);
            await fetchAbouts();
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
        setForm(emptyAboutCreateModel);
        setIsEditing(false);
    };

    return (
        <div className="page-container">
            <PageHeader title="Hakkımda Sayfası" subtitle="Hakkımda içeriklerini yönetin" />

            {error && <div className="error-message">{error}</div>}

            <div className="card">
                <h3>{isEditing ? 'Kayıt Güncelle' : 'Yeni Kayıt Ekle'}</h3>
                <form onSubmit={handleSubmit} style={{ marginTop: '16px' }}>

                    <div className="form-group">
                        <label className="form-label">Açıklama</label>
                        <textarea
                            name="description"
                            className="form-control"
                            value={form.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Resim 1 URL</label>
                            <input type="text" name="imageUrl1" className="form-control" value={form.imageUrl1} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Resim 2 URL</label>
                            <input type="text" name="imageUrl2" className="form-control" value={form.imageUrl2} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Madde 1</label>
                            <input type="text" name="item1" className="form-control" value={form.item1} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Madde 2</label>
                            <input type="text" name="item2" className="form-control" value={form.item2} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Madde 3</label>
                            <input type="text" name="item3" className="form-control" value={form.item3} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Madde 4</label>
                            <input type="text" name="item4" className="form-control" value={form.item4} onChange={handleChange} required />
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
                                    <th>Resim 1</th>
                                    <th>Resim 2</th>
                                    <th>Açıklama</th>
                                    <th>Madde 1</th>
                                    <th>Madde 2</th>
                                    <th>Madde 3</th>
                                    <th>Madde 4</th>
                                    <th>İşlemler</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item, index) => (
                                    <tr key={item.aboutId}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <img src={item.imageUrl1} alt="About 1" className="table-img" />
                                        </td>
                                        <td>
                                            <img src={item.imageUrl2} alt="About 2" className="table-img" />
                                        </td>
                                        <td>{item.description ? item.description.substring(0, 50) + '...' : ''}</td>
                                        <td>{item.item1}</td>
                                        <td>{item.item2}</td>
                                        <td>{item.item3}</td>
                                        <td>{item.item4}</td>
                                        <td>
                                            <button className="btn btn-sm btn-warning" onClick={() => handleEdit(item)} disabled={submitting}>Düzenle</button>
                                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.aboutId)} disabled={submitting}>Sil</button>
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

export default AboutPage;
