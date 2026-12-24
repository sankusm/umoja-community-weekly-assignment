import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from './core/auth/AuthProvider';
import RequireAuth from './core/components/RequireAuth';
import AppShell from './core/layout/AppShell';
import CommunitiesPage from './core/pages/CommunitiesPage';
import CommunityPage from './core/pages/CommunityPage';
import LoginPage from './core/pages/LoginPage';
import RegisterPage from './core/pages/RegisterPage';
import ProfilePage from './core/pages/ProfilePage';
import NotFoundPage from './core/pages/NotFoundPage';
export default function App(){return <AuthProvider><Routes><Route element={<AppShell/>}><Route index element={<CommunitiesPage/>}/><Route path="communities/:id" element={<CommunityPage/>}/><Route path="login" element={<LoginPage/>}/><Route path="register" element={<RegisterPage/>}/><Route element={<RequireAuth/>}><Route path="profile" element={<ProfilePage/>}/></Route><Route path="not-found" element={<NotFoundPage/>}/><Route path="*" element={<NotFoundPage/>}/></Route></Routes></AuthProvider>;}
