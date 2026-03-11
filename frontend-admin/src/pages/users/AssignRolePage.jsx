import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import userService from '../../services/userService';

const AssignRolePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // States corresponding to transcript requests
    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        fetchUserRoles();
    }, [id]);

    const fetchUserRoles = async () => {
        setLoading(true);
        try {
            const response = await userService.getRolesByUserId(id);
            setRoles(Array.isArray(response) ? response : []);
            setError(null);
        } catch (err) {
            console.error("Rol atama verileri getirilirken hata:", err);
            setError("Kullanıcının rolleri getirilemedi. Sistemde böyle bir kullanıcı olmayabilir.");
        } finally {
            setLoading(false);
        }
    };

    const handleCheckboxChange = (roleId) => {
        setRoles(prevRoles =>
            prevRoles.map(role =>
                role.roleId === roleId
                    ? { ...role, roleExist: !role.roleExist }
                    : role
            )
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        setSuccessMessage("");

        try {
            await userService.assignRoles(id, roles);
            setSuccessMessage("Kullanıcı rolleri başarıyla güncellendi.");
            // Optionally redirect after a short delay
            setTimeout(() => {
                navigate('/users');
            }, 2000);
        } catch (err) {
            console.error("Rol atama kaydetme hatası:", err);
            if (err.response?.data?.message) {
                setError(err.response.data.message);
            } else {
                setError("Roller güncellenirken beklenmeyen bir hata oluştu.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <PageHeader title="Rol Atama" breadcrumbs={['Ana Sayfa', 'Kullanıcılar', 'Rol Atama']} />

            <p className="text-muted mb-4">Seçili roller kullanıcıya atanacaktır.</p>

            <div className="row">
                <div className="col-md-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-white border-bottom-0 pt-4 pb-2">
                            <h6 className="card-title fw-bold mb-0">Rolleri Seçin</h6>
                        </div>
                        <div className="card-body">
                            {loading ? (
                                <div className="text-center py-4 text-muted">Roller yükleniyor...</div>
                            ) : error && !roles.length ? (
                                <div className="alert alert-danger">{error}</div>
                            ) : roles.length === 0 ? (
                                <div className="alert alert-warning">Sistemde atanabilecek hiçbir rol bulunmuyor. Önce Roller menüsünden yeni rol oluşturun.</div>
                            ) : (
                                <form onSubmit={handleSubmit}>

                                    {error && (
                                        <div className="alert alert-danger py-2 mb-3">
                                            {error}
                                        </div>
                                    )}

                                    {successMessage && (
                                        <div className="alert alert-success py-2 mb-3">
                                            <i className="fa fa-check-circle me-2"></i> {successMessage} <br />
                                            <small>Listeye yönlendiriliyorsunuz...</small>
                                        </div>
                                    )}

                                    <div className="mb-4">
                                        {roles.map((role) => (
                                            <div className="form-check mb-2 custom-check-lg" key={role.roleId}>
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    id={`role-${role.roleId}`}
                                                    checked={role.roleExist}
                                                    onChange={() => handleCheckboxChange(role.roleId)}
                                                />
                                                <label className="form-check-label ms-2" htmlFor={`role-${role.roleId}`}>
                                                    {role.roleName}
                                                </label>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="d-flex justify-content-between align-items-center mt-4">
                                        <button
                                            type="button"
                                            className="btn btn-light"
                                            onClick={() => navigate('/users')}
                                            disabled={submitting}
                                        >
                                            <i className="fa fa-arrow-left me-2"></i> İptal
                                        </button>

                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                            disabled={submitting}
                                        >
                                            <i className="fa fa-save me-2"></i>
                                            {submitting ? 'Kaydediliyor...' : 'Rolleri Ata'}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AssignRolePage;
