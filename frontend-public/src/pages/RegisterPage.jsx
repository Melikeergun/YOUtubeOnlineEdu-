import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import { emptyRegisterModel } from '../models/authModels';

const RegisterPage = () => {
    const [form, setForm] = useState(emptyRegisterModel);
    const [submitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState([]);
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const validateForm = () => {
        const errs = [];
        if (!form.firstName.trim()) errs.push('Ad alanı boş bırakılamaz.');
        if (!form.lastName.trim()) errs.push('Soyad alanı boş bırakılamaz.');
        if (!form.userName.trim()) errs.push('Kullanıcı Adı boş bırakılamaz.');
        if (!form.email.trim()) errs.push('Email alanı boş bırakılamaz.');
        if (!form.password) errs.push('Şifre alanı boş bırakılamaz.');
        if (!form.confirmPassword) errs.push('Şifre Tekrar alanı boş bırakılamaz.');
        if (form.password && form.confirmPassword && form.password !== form.confirmPassword) {
            errs.push('Şifre ve şifre tekrarı eşleşmiyor.');
        }
        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors([]);
        setSuccessMessage('');

        const validationErrors = validateForm();
        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            setSubmitting(true);
            const res = await authService.register(form);
            // Axios Client returns res.data directly or parses on interceptor depending on project structure
            // In API we return Ok({ message: "..." })
            setSuccessMessage('Kayıt başarılı, giriş sayfasına yönlendiriliyorsunuz...');
            setTimeout(() => {
                navigate('/login');
            }, 2500);
        } catch (err) {
            if (err.response && err.response.data && err.response.data.errors) {
                // Identity error array string format
                setErrors(err.response.data.errors);
            } else if (err.response && err.response.data && err.response.data.message) {
                setErrors([err.response.data.message]);
            } else {
                setErrors(['Sunucuya bağlanılırken beklenmeyen bir hata oluştu.']);
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="container">
                <div className="auth-card">
                    <h2 className="text-center mb-4">Yeni Kayıt Oluştur</h2>

                    {successMessage && (
                        <div className="auth-success">
                            <i className="fa fa-check-circle"></i> {successMessage}
                        </div>
                    )}

                    {errors.length > 0 && (
                        <div className="auth-errors">
                            <ul>
                                {errors.map((err, index) => <li key={index}>{err}</li>)}
                            </ul>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group row">
                            <div className="col-md-6 mb-3">
                                <label>Ad</label>
                                <input type="text" name="firstName" value={form.firstName} onChange={handleChange} className="form-control" />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Soyad</label>
                                <input type="text" name="lastName" value={form.lastName} onChange={handleChange} className="form-control" />
                            </div>
                        </div>

                        <div className="form-group mb-3">
                            <label>Kullanıcı Adı</label>
                            <input type="text" name="userName" value={form.userName} onChange={handleChange} className="form-control" />
                        </div>

                        <div className="form-group mb-3">
                            <label>Email</label>
                            <input type="email" name="email" value={form.email} onChange={handleChange} className="form-control" />
                        </div>

                        <div className="form-group row">
                            <div className="col-md-6 mb-3">
                                <label>Şifre</label>
                                <input type="password" name="password" value={form.password} onChange={handleChange} className="form-control" />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Şifre Tekrar</label>
                                <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="form-control" />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
                            {submitting ? 'Kaydediliyor...' : 'Kayıt Ol'}
                        </button>

                        <div className="auth-footer mt-3 text-center">
                            <p>Zaten hesabın var mı? <Link to="/login">Giriş Yap</Link></p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
