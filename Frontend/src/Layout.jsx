import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import useAuth from './features/auth/context/useAuth';

const links = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/portfolio', 'Portfolio'],
  ['/blog', 'Blog'], ['/careers', 'Careers'], ['/contact', 'Contact']];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { user, isLoading } = useAuth();
  const pathname = useLocation().pathname;
  const isHomePage = pathname === '/';
  const hasRgbBackground = !['/contact', '/login', '/register', '/admin/login'].includes(pathname);
  const hasRgbGraph = hasRgbBackground && !isHomePage;
  const visibleLinks = user ? links : links.filter(([to]) => to === '/');

  function closeMenu() {
    setOpen(false);
  }

  return (
    <div className={`app-layout flex min-h-screen flex-col${hasRgbBackground ? ' app-layout--rgb' : ''}`}>
      <header className="app-header sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-[5%] py-4 shadow-sm backdrop-blur-md">
        <Link to="/" className="text-2xl font-bold tracking-tight text-ink no-underline transition-colors hover:text-teal">Sernite<span className="text-teal">.</span></Link>
        <button
          className="app-menu-button rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-ink hover:border-teal hover:text-teal md:hidden"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <nav id="primary-navigation" className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-2 md:flex md:w-auto md:flex-row md:items-center md:gap-1`}>
          {visibleLinks.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              onClick={closeMenu}
              className={({ isActive }) => `app-nav-link rounded-full px-3 py-2 text-sm text-ink no-underline hover:bg-mint/60 hover:text-teal ${isActive ? 'bg-mint font-semibold text-teal' : ''}`}
            >
              {label}
            </NavLink>
          ))}
          {!isLoading && (user ? (
            <NavLink
              to={user.role === 'admin' ? '/admin' : '/dashboard'}
              onClick={closeMenu}
              className={({ isActive }) => `app-nav-link rounded-full px-3 py-2 text-sm text-ink no-underline hover:bg-mint/60 hover:text-teal ${isActive ? 'bg-mint font-semibold text-teal' : ''}`}
            >
              Dashboard
            </NavLink>
          ) : (
            <>
              <NavLink
                to="/login"
                onClick={closeMenu}
                className={({ isActive }) => `app-nav-link rounded-full px-3 py-2 text-sm text-ink no-underline hover:bg-mint/60 hover:text-teal ${isActive ? 'bg-mint font-semibold text-teal' : ''}`}
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                onClick={closeMenu}
                className={({ isActive }) => `app-nav-link rounded-full px-3 py-2 text-sm text-ink no-underline hover:bg-mint/60 hover:text-teal ${isActive ? 'bg-mint font-semibold text-teal' : ''}`}
              >
                Register
              </NavLink>
            </>
          ))}
        </nav>
      </header>
      <main className={`app-main flex-1${isHomePage ? '' : ' app-main--animated'}${hasRgbGraph ? ' app-main--rgb-graph' : ''}`}>
        {hasRgbGraph && (
          <svg className="app-rgb-graph" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="appRgbGraph">
                <stop offset="0%" stopColor="#ff365e" />
                <stop offset="50%" stopColor="#20cd97" />
                <stop offset="100%" stopColor="#2270ff" />
              </linearGradient>
            </defs>
            <path d="M-20 720 C180 700 180 470 390 520 S630 690 770 470 S980 370 1120 480 S1300 600 1460 220" />
            <path d="M-20 280 C180 340 260 190 420 300 S650 520 820 360 S1050 200 1190 330 S1350 460 1460 350" />
          </svg>
        )}
        <Outlet />
      </main>
      <footer className="app-footer border-t border-mint bg-mint/60 px-[5%] py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="font-semibold tracking-tight">Sernite Technology Services</p>
          {user && (
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link className="app-footer-link text-slate-600 hover:text-teal" to="/industries">Industries</Link>
              <Link className="app-footer-link text-slate-600 hover:text-teal" to="/projects">Projects</Link>
              <Link className="app-footer-link text-slate-600 hover:text-teal" to="/case-studies">Case studies</Link>
              <Link className="app-footer-link text-slate-600 hover:text-teal" to="/team">Team</Link>
              <Link className="app-footer-link text-slate-600 hover:text-teal" to="/testimonials">Testimonials</Link>
              <Link className="app-footer-link text-slate-600 hover:text-teal" to="/faq">FAQ</Link>
              <Link className="app-footer-link text-slate-600 hover:text-teal" to="/quote">Request a quote</Link>
            </nav>
          )}
        </div>
      </footer>
    </div>
  );
}
