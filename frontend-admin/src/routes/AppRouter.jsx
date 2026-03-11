import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';

// Pages
import DashboardPage from '../pages/dashboard/DashboardPage';
import AboutPage from '../pages/about/AboutPage';
import BannersPage from '../pages/banners/BannersPage';
import BlogsPage from '../pages/blogs/BlogsPage';
import BlogCategoriesPage from '../pages/blogCategories/BlogCategoriesPage';
import ContactsPage from '../pages/contacts/ContactsPage';
import CourseCategoriesPage from '../pages/courseCategories/CourseCategoriesPage';
import CoursesPage from '../pages/courses/CoursesPage';
import MessagesPage from '../pages/messages/MessagesPage';
import MessageDetailPage from '../pages/messages/MessageDetailPage';
import RolesPage from '../pages/roles/RolesPage';
import SocialMediasPage from '../pages/socialMedias/SocialMediasPage';
import SubscribersPage from '../pages/subscribers/SubscribersPage';
import TestimonialsPage from '../pages/testimonials/TestimonialsPage';
import UsersPage from '../pages/users/UsersPage';
import AssignRolePage from '../pages/users/AssignRolePage';

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<AdminLayout />}>
                {/* Redirect empty path to Dashboard */}
                <Route index element={<Navigate to="/dashboard" replace />} />

                {/* Entity Routes */}
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="banners" element={<BannersPage />} />
                <Route path="blogs" element={<BlogsPage />} />
                <Route path="blog-categories" element={<BlogCategoriesPage />} />
                <Route path="contacts" element={<ContactsPage />} />
                <Route path="course-categories" element={<CourseCategoriesPage />} />
                <Route path="courses" element={<CoursesPage />} />
                <Route path="messages" element={<MessagesPage />} />
                <Route path="messages/:id" element={<MessageDetailPage />} />
                <Route path="roles" element={<RolesPage />} />
                <Route path="social-medias" element={<SocialMediasPage />} />
                <Route path="subscribers" element={<SubscribersPage />} />
                <Route path="testimonials" element={<TestimonialsPage />} />
                <Route path="users" element={<UsersPage />} />
                <Route path="users/:id/roles" element={<AssignRolePage />} />
            </Route>
        </Routes>
    );
};

export default AppRouter;
