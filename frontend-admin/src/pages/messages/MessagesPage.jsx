import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import messageService from '../../services/messageService';
import Swal from 'sweetalert2';

const MessagesPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            setLoading(true);
            const res = await messageService.getAll();
            setItems(res || []);
            setError(null);
        } catch (err) {
            setError('Mesajlar çekilirken hata oluştu. Lütfen API bağlantısını kontrol edin.');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenMessage = (id) => {
        navigate(`/messages/${id}`);
    }

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'Silmek istediğinize emin misiniz?',
            text: "Bu işlemi geri alamazsınız.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Evet, sil',
            cancelButtonText: 'İptal'
        });

        if (result.isConfirmed) {
            try {
                await messageService.remove(id);
                await fetchMessages();
                Swal.fire('Silindi!', 'Kayıt başarıyla silindi.', 'success');
            } catch (err) {
                Swal.fire('Hata!', 'Silme işlemi başarısız.', 'error');
            }
        }
    };

    return (
        <div className="page-container">
            <PageHeader title="Gelen Mesajlar" subtitle="İletişim formundan gelen mesajları görüntüleyin" />

            {error && <div className="error-message">{error}</div>}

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
                                    <th>Gönderen Adı Soyadı</th>
                                    <th>Email</th>
                                    <th>Konu</th>
                                    <th>İşlemler</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item, index) => (
                                    <tr key={item.messageId}>
                                        <td>{index + 1}</td>
                                        <td>{item.name}</td>
                                        <td>{item.email}</td>
                                        <td>{item.subject}</td>
                                        <td>
                                            <button className="btn btn-sm btn-info" onClick={() => handleOpenMessage(item.messageId)} style={{ marginRight: '5px', backgroundColor: '#0dcaf0', color: '#fff', border: 'none' }}>Mesajı Aç</button>
                                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.messageId)}>Sil</button>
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

export default MessagesPage;
