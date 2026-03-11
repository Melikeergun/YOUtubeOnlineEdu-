import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const LoginPage = () => {
    const [form, setForm] = useState({ email: '', password: '' });
    const [fieldErrors, setFieldErrors] = useState([]);
    const [backendError, setBackendError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const validateForm = () => {
        const errs = [];
        if (!form.email.trim()) errs.push('Email alanı boş bırakılamaz.');
        if (!form.password) errs.push('Şifre alanı boş bırakılamaz.');
        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFieldErrors([]);
        setBackendError('');

        const validationErrors = validateForm();
        if (validationErrors.length > 0) {
            setFieldErrors(validationErrors);
            return;
        }

        try {
            setSubmitting(true);
            const res = await authService.login(form);
            // Result is mapped directly due to potential interceptors, defaults to res.data if basic axios
            const data = res.data || res;

            // Persist user info so teacher panel can read user.id
            localStorage.setItem('user', JSON.stringify(data));

            // Redirect based on roles
            if (data.role === 'Admin') navigate('/admin');
            else if (data.role === 'Teacher') navigate('/teacher/my-courses');
            else if (data.role === 'Student') navigate('/student');
            else navigate('/'); // User/Default

        } catch (err) {
            if (err.response && err.response.data && err.response.data.message) {
                setBackendError(err.response.data.message);
            } else {
                setBackendError('Email veya şifre hatalı.');
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="container">
                <div className="auth-card">
                    <h2 className="text-center mb-4">Giriş Yap</h2>
                    <p className="text-center text-muted mb-4">Hesabınıza giriş yapmak için bilgilerinizi girin.</p>

                    {backendError && (
                        <div className="auth-errors text-center">
                            {backendError}
                        </div>
                    )}

                    {fieldErrors.length > 0 && (
                        <div className="auth-errors">
                            <ul>
                                {fieldErrors.map((err, idx) => <li key={idx}>{err}</li>)}
                            </ul>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group mb-3">
                            <label>Email</label>
                            <input type="email" name="email" value={form.email} onChange={handleChange} className="form-control" />
                        </div>

                        <div className="form-group mb-4">
                            <label>Şifre</label>
                            <input type="password" name="password" value={form.password} onChange={handleChange} className="form-control" />
                        </div>

                        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
                            {submitting ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
                        </button>

                        <div className="auth-footer mt-3 text-center">
                            <p>Hesabın yok mu? <Link to="/register">Kayıt Ol</Link></p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
