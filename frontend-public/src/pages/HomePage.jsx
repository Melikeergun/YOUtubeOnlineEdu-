import React from 'react';
import BannerSection from '../components/home/BannerSection';
import HomeCourseCategoriesSection from '../components/home/HomeCourseCategoriesSection';
import HomePopularCoursesSection from '../components/home/HomePopularCoursesSection';

const HomePage = () => {
    return (
        <div className="home-page">
            <BannerSection />
            <HomeCourseCategoriesSection />
            <HomePopularCoursesSection />

        </div>
    );
};

export default HomePage;
