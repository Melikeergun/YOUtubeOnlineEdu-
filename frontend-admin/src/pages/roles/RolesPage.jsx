import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import roleService from '../../services/roleService';
import { emptyRoleCreateModel } from '../../models/roleModels';

const RolesPage = () => {
    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [backendErrors, setBackendErrors] = useState([]);
    const [form, setForm] = useState(emptyRoleCreateModel);

    // Deletion Modal States
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [roleToDelete, setRoleToDelete] = useState(null);

    useEffect(() => {
        fetchRoles();
    }, []);

    const fetchRoles = async () => {
        setLoading(true);
        try {
            const response = await roleService.getAll();
            setRoles(Array.isArray(response) ? response : []);
            setBackendErrors([]); // Clear errors on fresh load
        } catch (error) {
            console.error("Roller getirilirken hata:", error);
            setBackendErrors(["Roller listelenemedi. Lütfen tekrar deneyin."]);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name.trim()) {
            setBackendErrors(["Rol adı boş bırakılamaz."]);
            return;
        }

        setSubmitting(true);
        setBackendErrors([]);

        try {
            await roleService.create(form);
            setForm(emptyRoleCreateModel); // Reset form
            fetchRoles(); // Refresh list
        } catch (error) {
            console.error("Rol oluşturma hatası:", error);
            if (error.response?.data?.errors) {
                setBackendErrors(error.response.data.errors);
            } else if (error.response?.data?.message) {
                setBackendErrors([error.response.data.message]);
            } else {
                setBackendErrors(["Rol oluşturulurken beklenmeyen bir hata oluştu."]);
            }
        } finally {
            setSubmitting(false);
        }
    };

    const openDeleteModal = (role) => {
        setRoleToDelete(role);
        setDeleteModalOpen(true);
    };

    const closeDeleteModal = () => {
        setRoleToDelete(null);
        setDeleteModalOpen(false);
        setBackendErrors([]); // Clear potential deletion errors on close
    };

    const handleDelete = async () => {
        if (!roleToDelete) return;

        try {
            await roleService.remove(roleToDelete.id);
            fetchRoles();
            closeDeleteModal();
        } catch (error) {
            console.error("Rol silinirken hata:", error);
            if (error.response?.data?.errors) {
                setBackendErrors(error.response.data.errors);
            } else if (error.response?.data?.message) {
                setBackendErrors([error.response.data.message]);
            } else {
                setBackendErrors(["Rol silinirken beklenmeyen bir hata oluştu."]);
            }
            // Keep delete modal open optionally or close it, here we decide just listing errors is fine
            setDeleteModalOpen(false);
        }
    };

    return (
        <div>
            <PageHeader title="Rol Listesi" breadcrumbs={['Ana Sayfa', 'Roller']} />

            <p className="text-muted mb-4">Admin, Teacher ve Student rollerini yönetin.</p>

            {/* Contextual System Note */}
            <div className="alert alert-info py-2" role="alert" style={{ fontSize: '0.9rem' }}>
                <i className="fa fa-info-circle me-2"></i>
                Sistemin doğru çalışması için <span className="fw-bold">Admin, Teacher</span> ve <span className="fw-bold">Student</span> rollerinin tanımlı olması gerekir.
            </div>

            {backendErrors.length > 0 && (
                <div className="alert alert-danger py-2">
                    <ul className="mb-0 ps-3">
                        {backendErrors.map((err, idx) => (
                            <li key={idx}>{err}</li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="row">
                <div className="col-md-4 mb-4">
                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-white border-bottom-0 pt-4 pb-0">
                            <h6 className="card-title fw-bold mb-0">Yeni Rol Oluştur</h6>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Rol Adı</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Örn: Student"
                                    />
                                </div>
                                <div className="text-end">
                                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                                        <i className="fa fa-save me-2"></i>
                                        {submitting ? 'Kaydediliyor...' : 'Kaydet'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="col-md-8">
                    <div className="card shadow-sm border-0">
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="ps-4">#</th>
                                            <th>Rol Adı</th>
                                            <th className="text-end pe-4">İşlemler</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {loading ? (
                                            <tr>
                                                <td colSpan="3" className="text-center py-4 text-muted">Yükleniyor...</td>
                                            </tr>
                                        ) : roles.length === 0 ? (
                                            <tr>
                                                <td colSpan="3" className="text-center py-4 text-muted">Henüz rol bulunmuyor.</td>
                                            </tr>
                                        ) : (
                                            roles.map((role) => (
                                                <tr key={role.id}>
                                                    <td className="ps-4">{role.id}</td>
                                                    <td className="fw-medium">{role.name}</td>
                                                    <td className="text-end pe-4">
                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() => openDeleteModal(role)}
                                                        >
                                                            <i className="fa fa-trash"></i> Sil
                                                        </button>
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
            </div>

            <ConfirmDialog
                isOpen={deleteModalOpen}
                title="Rol Sil"
                message={`"${roleToDelete?.name}" isimli rolü silmek istediğinize emin misiniz?`}
                onConfirm={handleDelete}
                onCancel={closeDeleteModal}
            />
        </div>
    );
};

export default RolesPage;
