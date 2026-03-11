import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import userService from '../../services/userService';

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await userService.getAll();
            setUsers(Array.isArray(response) ? response : []);
            setError(null);
        } catch (err) {
            console.error("Kullanıcılar getirilirken hata:", err);
            setError("Kullanıcı listesi yüklenemedi. Lütfen tekrar deneyin.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <PageHeader title="Kullanıcı Listesi" breadcrumbs={['Ana Sayfa', 'Kullanıcılar']} />

            <p className="text-muted mb-4">Kullanıcılara rol atama işlemlerini buradan yapabilirsiniz.</p>

            {error && (
                <div className="alert alert-danger py-2">
                    <i className="fa fa-exclamation-circle me-2"></i> {error}
                </div>
            )}

            <div className="card shadow-sm border-0">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="ps-4">#</th>
                                    <th>Ad Soyad</th>
                                    <th>Kullanıcı Adı</th>
                                    <th>Email</th>
                                    <th className="text-end pe-4">İşlemler</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="5" className="text-center py-4 text-muted">Yükleniyor...</td>
                                    </tr>
                                ) : users.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center py-4 text-muted">Sistemde kullanıcı bulunmuyor.</td>
                                    </tr>
                                ) : (
                                    users.map((user) => (
                                        <tr key={user.id}>
                                            <td className="ps-4">{user.id}</td>
                                            <td className="fw-medium">
                                                {user.firstName || user.lastName ? `${user.firstName} ${user.lastName}` : <span className="text-muted fst-italic">Belirtilmemiş</span>}
                                            </td>
                                            <td>{user.userName}</td>
                                            <td>{user.email}</td>
                                            <td className="text-end pe-4">
                                                <Link
                                                    to={`/users/${user.id}/roles`}
                                                    className="btn btn-sm btn-outline-primary"
                                                >
                                                    <i className="fa fa-user-shield"></i> Rol Ata
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UsersPage;
