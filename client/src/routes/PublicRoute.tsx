import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import PageLoader from './PageLoader';

export default function PublicRoute({ children }: { children: JSX.Element }) {

const { token, loading } = useSelector((state: RootState) => state.auth);
if (loading) {
 return <PageLoader />;
}

if (token) {
// Already logged in → go to dashboard
    return <Navigate to="/users" replace />;
}

  return children;
}
