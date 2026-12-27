import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';

const links = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/portfolio', 'Portfolio'],
  ['/blog', 'Blog'], ['/careers', 'Careers'], ['/contact', 'Contact'], ['/login', 'Login']];

export default function Layout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-[5%] py-4 shadow-sm backdrop-blur-md">
        <Link to="/" className="text-2xl font-bold tracking-tight text-ink no-underline transition-colors hover:text-teal">Sernite<span className="text-teal">.</span></Link>
        <button
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-ink transition-colors hover:border-teal hover:text-teal md:hidden"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <nav id="primary-navigation" className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-2 md:flex md:w-auto md:flex-row md:items-center md:gap-1`}>
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `rounded-full px-3 py-2 text-sm text-ink no-underline transition-colors hover:bg-mint/60 hover:text-teal ${isActive ? 'bg-mint font-semibold text-teal' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="border-t border-mint bg-mint/60 px-[5%] py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="font-semibold tracking-tight">Sernite Technology Services</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link className="text-slate-600 transition-colors hover:text-teal" to="/industries">Industries</Link>
            <Link className="text-slate-600 transition-colors hover:text-teal" to="/projects">Projects</Link>
            <Link className="text-slate-600 transition-colors hover:text-teal" to="/case-studies">Case studies</Link>
            <Link className="text-slate-600 transition-colors hover:text-teal" to="/team">Team</Link>
            <Link className="text-slate-600 transition-colors hover:text-teal" to="/testimonials">Testimonials</Link>
            <Link className="text-slate-600 transition-colors hover:text-teal" to="/faq">FAQ</Link>
            <Link className="text-slate-600 transition-colors hover:text-teal" to="/quote">Request a quote</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
