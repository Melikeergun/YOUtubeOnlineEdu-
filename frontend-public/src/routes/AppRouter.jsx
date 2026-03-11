import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';

// Pages
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import CoursesPage from '../pages/CoursesPage';
import CourseDetailPage from '../pages/CourseDetailPage';
import InstructorsPage from '../pages/InstructorsPage';
import BlogPage from '../pages/BlogPage';
import ContactPage from '../pages/ContactPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import AdminPlaceholder from '../pages/AdminPlaceholder';
import StudentPlaceholder from '../pages/StudentPlaceholder';
import TeacherLayout from '../layouts/TeacherLayout';
import TeacherCoursesPage from '../pages/teacher/TeacherCoursesPage';
import TeacherProfilePage from '../pages/teacher/TeacherProfilePage';
import TeacherBlogsPage from '../pages/teacher/TeacherBlogsPage';
import TeacherCreateCoursePage from '../pages/teacher/TeacherCreateCoursePage';
import TeacherUpdateCoursePage from '../pages/teacher/TeacherUpdateCoursePage';

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<PublicLayout />}>
                <Route index element={<HomePage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="courses" element={<CoursesPage />} />
                <Route path="courses/:id" element={<CourseDetailPage />} />
                <Route path="instructors" element={<InstructorsPage />} />
                <Route path="blog" element={<BlogPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />

                {/* Role Placeholders */}
                <Route path="admin" element={<AdminPlaceholder />} />
                <Route path="student" element={<StudentPlaceholder />} />
            </Route>

            {/* Teacher Panel - outside PublicLayout */}
            <Route path="/teacher" element={<TeacherLayout />}>
                <Route index element={<TeacherCoursesPage />} />
                <Route path="my-courses" element={<TeacherCoursesPage />} />
                <Route path="my-courses/create" element={<TeacherCreateCoursePage />} />
                <Route path="my-courses/edit/:id" element={<TeacherUpdateCoursePage />} />
                <Route path="profile" element={<TeacherProfilePage />} />
                <Route path="blogs" element={<TeacherBlogsPage />} />
            </Route>
        </Routes>
    );
};

export default AppRouter;
