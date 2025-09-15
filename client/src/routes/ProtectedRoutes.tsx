import { Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import AppLayout from './../layout/AppLayout';
import { lazy, Suspense } from 'react';

const Users = lazy(() => import('../components/users/Users'));
const Profile = lazy(() => import('../components/users/Profile'));
const Dashboard = lazy(() => import('../components/dashboard/Dashboard'));
const Contacts = lazy(() => import('../components/contacts/Index'));
const Calendar = lazy(() => import('../components/calendar/Index'));

export default function ProtectedRoutes() {
  return (
    <Route
      path="/"
      element={
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={ <Dashboard /> } />
      <Route path="calendar" element={<Calendar />} />
      <Route path="users" element={<Users />} />
      <Route path="profile" element={<Profile />} />
      <Route path="contacts" element={<Contacts />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  );
}
