import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import PageLoader from './PageLoader';

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { token, loading } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  if (loading) return <PageLoader />;

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
