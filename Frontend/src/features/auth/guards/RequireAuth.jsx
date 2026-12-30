import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../context/useAuth';

export default function RequireAuth({ role }) {
  const { user, isLoading, sessionError } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <p className="px-[5%] py-12 text-slate-600">Checking your session…</p>;
  }

  if (sessionError) {
    return <p className="workspace-notice mx-[5%] my-8" role="alert">{sessionError}</p>;
  }

  if (!user) {
    return (
      <Navigate
        replace
        state={{ from: location.pathname }}
        to={role === 'admin' ? '/admin/login' : '/login'}
      />
    );
  }

  if (role && user.role !== role) {
    return <Navigate replace to="/" />;
  }

  return <Outlet />;
}
