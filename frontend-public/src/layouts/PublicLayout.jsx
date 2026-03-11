import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const PublicLayout = () => {
    return (
        <div className="public-layout">
            {/* Header / Navbar */}
            <header className="public-header">
                <div className="container header-container">
                    <div className="brand">
                        <Link to="/"><h1>Online Edu</h1></Link>
                    </div>
                    <nav className="navbar">
                        <ul>
                            <li><Link to="/">Ana Sayfa</Link></li>
                            <li><Link to="/about">Hakkımızda</Link></li>
                            <li><Link to="/courses">Kurslar</Link></li>
                            <li><Link to="/instructors">Eğitmenler</Link></li>
                            <li><Link to="/blog">Blog</Link></li>
                            <li><Link to="/contact">İletişim</Link></li>
                        </ul>
                    </nav>
                    <div className="header-actions">
                        <Link to="/login" className="btn btn-outline">Giriş Yap</Link>
                        <Link to="/register" className="btn btn-primary">Kayıt Ol</Link>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="public-main">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="public-footer">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Online Edu. Tüm hakları saklıdır.</p>
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;
