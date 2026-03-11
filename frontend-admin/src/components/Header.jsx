import React from 'react';

const Header = () => {
    return (
        <header className="top-header">
            <div className="header-left">
                {/* Opsiyonel: Hamburger menü vs. eklenebilir */}
            </div>
            <div className="header-right">
                <span className="admin-badge">Online Edu Admin</span>
            </div>
        </header>
    );
};

export default Header;
