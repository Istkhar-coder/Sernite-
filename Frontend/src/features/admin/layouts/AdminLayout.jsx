import { NavLink, Outlet } from 'react-router-dom';
import SignOutButton from '../../auth/components/SignOutButton';

export default function AdminLayout() {
  return (
    <div className="workspace-layout">
      <aside className="workspace-sidebar">
        <p className="home-kicker">Admin workspace</p>
        <nav aria-label="Admin navigation">
          <NavLink end to="/admin">Overview</NavLink>
          <NavLink to="/admin/inquiries">Inquiries</NavLink>
        </nav>
        <p className="workspace-sidebar__note">Admin access requires a valid admin session.</p>
        <SignOutButton />
      </aside>
      <main className="workspace-content"><Outlet /></main>
    </div>
  );
}
