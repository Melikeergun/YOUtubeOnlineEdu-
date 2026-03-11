import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';

const TeacherLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        // Simple logout handling, clear localStorage or cookie if implemented
        // For now just redirect to home
        navigate('/');
    };

    const isActive = (path) => {
        return location.pathname.startsWith(path) ? 'active' : '';
    };

    return (
        <div className="teacher-layout d-flex" style={{ minHeight: '100vh', backgroundColor: '#f4f6f9' }}>
            {/* Sidebar */}
            <aside className="bg-dark text-white teacher-sidebar d-flex flex-column" style={{ width: '250px' }}>
                <div className="p-3 border-bottom border-secondary d-flex align-items-center">
                    <i className="fa fa-graduation-cap fs-4 me-2"></i>
                    <span className="fs-5 fw-bold">Eğitmen Paneli</span>
                </div>

                <div className="flex-grow-1 py-3">
                    <ul className="nav flex-column">
                        <li className="nav-item">
                            <Link to="/teacher/my-courses" className={`nav-link text-white py-3 px-4 ${isActive('/teacher/my-courses')}`} style={{ borderLeft: isActive('/teacher/my-courses') ? '4px solid #0d6efd' : '4px solid transparent', backgroundColor: isActive('/teacher/my-courses') ? 'rgba(255,255,255,0.05)' : 'transparent' }}>
                                <i className="fa fa-play-circle me-3 w-20px text-center"></i>
                                Kurslarım
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/teacher/profile" className={`nav-link text-white py-3 px-4 ${isActive('/teacher/profile')}`} style={{ borderLeft: isActive('/teacher/profile') ? '4px solid #0d6efd' : '4px solid transparent', backgroundColor: isActive('/teacher/profile') ? 'rgba(255,255,255,0.05)' : 'transparent' }}>
                                <i className="fa fa-user me-3 w-20px text-center"></i>
                                Profil Bilgilerim
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/teacher/blogs" className={`nav-link text-white py-3 px-4 ${isActive('/teacher/blogs')}`} style={{ borderLeft: isActive('/teacher/blogs') ? '4px solid #0d6efd' : '4px solid transparent', backgroundColor: isActive('/teacher/blogs') ? 'rgba(255,255,255,0.05)' : 'transparent' }}>
                                <i className="fa fa-pencil me-3 w-20px text-center"></i>
                                Bloglarım
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className="p-3 border-top border-secondary">
                    <button onClick={handleLogout} className="btn btn-outline-light w-100 text-start">
                        <i className="fa fa-sign-out me-2"></i> Çıkış Yap
                    </button>
                    <Link to="/" className="btn btn-link text-white text-decoration-none w-100 text-start mt-2">
                        <i className="fa fa-home me-2"></i> Siteye Dön
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow-1 d-flex flex-column teacher-content">
                <header className="bg-white shadow-sm p-3 d-flex justify-content-between align-items-center mb-4">
                    <h5 className="mb-0 text-dark">Hoş Geldiniz</h5>
                </header>

                <div className="container-fluid px-4 pb-4 flex-grow-1">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default TeacherLayout;
