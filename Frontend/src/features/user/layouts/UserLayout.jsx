import { NavLink, Outlet } from 'react-router-dom';
import SignOutButton from '../../auth/components/SignOutButton';

export default function UserLayout() {
  return (
    <div className="workspace-layout">
      <aside className="workspace-sidebar workspace-sidebar--user">
        <p className="home-kicker">Client workspace</p>
        <nav aria-label="User navigation">
          <NavLink end to="/dashboard">Overview</NavLink>
        </nav>
        <p className="workspace-sidebar__note">Signed-in users can access this workspace.</p>
        <SignOutButton />
      </aside>
      <div className="workspace-content"><Outlet /></div>
    </div>
  );
}
