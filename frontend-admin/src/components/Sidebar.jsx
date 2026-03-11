import React from 'react';
import { NavLink } from 'react-router-dom';
import MenuIcon from './MenuIcon';

const Sidebar = () => {
    const menuItems = [
        { label: "Dashboard", path: "/dashboard", icon: "dashboard" },
        { label: "Hakkında", path: "/about", icon: "list" },
        { label: "Banner", path: "/banners", icon: "image" },
        { label: "Blog Kategorileri", path: "/blog-categories", icon: "category" },
        { label: "Bloglar", path: "/blogs", icon: "article" },
        { label: "İletişim Bilgisi", path: "/contacts", icon: "phone" },
        { label: "Kurs Kategorileri", path: "/course-categories", icon: "playlist" },
        { label: "Kurslar", path: "/courses", icon: "school" },
        { label: "Mesajlar", path: "/messages", icon: "message" },
        { label: "Roller", path: "/roles", icon: "security" },
        { label: "Sosyal Medya", path: "/social-medias", icon: "share" },
        { label: "Aboneler", path: "/subscribers", icon: "users" },
        { label: "Referanslar", path: "/testimonials", icon: "quote" },
        { label: "Kullanıcılar", path: "/users", icon: "group" }
    ];

    return (
        <div className="sidebar">
            <div className="sidebar-brand">
                Online Edu
            </div>
            <nav className="sidebar-menu">
                <ul>
                    {menuItems.map((item, index) => (
                        <li key={index} className="sidebar-menu-item">
                            <NavLink
                                to={item.path}
                                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                            >
                                <MenuIcon name={item.icon} />
                                <span>{item.label}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;
