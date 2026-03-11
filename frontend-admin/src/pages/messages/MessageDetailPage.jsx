import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import messageService from '../../services/messageService';

const MessageDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchMessageDetail();
    }, [id]);

    const fetchMessageDetail = async () => {
        try {
            setLoading(true);
            const res = await messageService.getById(id);
            setItem(res);
            setError(null);
        } catch (err) {
            setError('Mesaj detayı çekilirken hata oluştu.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoBack = () => {
        navigate('/messages');
    }

    if (loading) {
        return (
            <div className="page-container">
                <PageHeader title="Mesaj İçeriği" />
                <div className="card loading">Yükleniyor...</div>
            </div>
        )
    }

    if (error || !item) {
        return (
            <div className="page-container">
                <PageHeader title="Mesaj İçeriği" />
                <div className="card error-message">{error || "Mesaj bulunamadı."}</div>
                <button className="btn btn-secondary" onClick={handleGoBack} style={{ marginTop: '15px' }}>Mesajlara Geri Dön</button>
            </div>
        )
    }

    return (
        <div className="page-container">
            <PageHeader title="Mesaj İçeriği" subtitle={`${item.name} tarafından gönderildi`} />

            <div className="card" style={{ maxWidth: '800px', padding: '30px' }}>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(150px, 20%) 1fr', gap: '15px', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>

                    <div style={{ fontWeight: '600', color: '#555' }}>Gönderen Adı Soyadı:</div>
                    <div style={{ color: '#333' }}>{item.name}</div>

                    <div style={{ fontWeight: '600', color: '#555' }}>Gönderen Email:</div>
                    <div style={{ color: '#0dcaf0', fontWeight: '500' }}>{item.email}</div>

                    <div style={{ fontWeight: '600', color: '#555' }}>Mesaj Konusu:</div>
                    <div style={{ color: '#333', fontWeight: '500' }}>{item.subject}</div>

                </div>

                <div>
                    <div style={{ fontWeight: '600', color: '#555', marginBottom: '10px' }}>Mesaj İçeriği:</div>
                    <div style={{
                        backgroundColor: '#f8f9fa',
                        padding: '20px',
                        borderRadius: '8px',
                        whiteSpace: 'pre-wrap',
                        lineHeight: '1.6',
                        color: '#444',
                        border: '1px solid #e9ecef'
                    }}>
                        {item.messageContent}
                    </div>
                </div>

                <div style={{ marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
                    <button className="btn btn-secondary" onClick={handleGoBack}>Mesajlara Geri Dön</button>
                </div>

            </div>
        </div>
    );
};

export default MessageDetailPage;
