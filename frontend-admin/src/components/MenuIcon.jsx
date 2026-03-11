import React from 'react';

const MenuIcon = ({ name }) => {
    const iconMap = {
        dashboard: "📊",
        list: "📋",
        image: "🖼️",
        category: "🗂️",
        article: "📰",
        phone: "☎️",
        playlist: "📚",
        school: "🎓",
        message: "💬",
        share: "🔗",
        users: "👥",
        quote: "❝"
    };

    return <span className="menu-icon">{iconMap[name] || "📌"}</span>;
};

export default MenuIcon;
