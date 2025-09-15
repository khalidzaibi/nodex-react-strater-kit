import { Route, Routes, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';

import ProtectedRoutes from './routes/ProtectedRoutes';
import PublicRoute from './routes/PublicRoute';
import PageLoader from './routes/PageLoader';
const Login = lazy(() => import('./pages/Login'));


export default function App() {
  return (
    <Suspense fallback={<div><PageLoader /></div>}>
      <Routes>
        {/* Public route */}
        <Route path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        {/* Protected routes */}
        {ProtectedRoutes()}

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
  );
}
