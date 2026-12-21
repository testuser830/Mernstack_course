import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import NotificationBell from './NotificationBell';
import { useUnread } from '../context/unreadContext';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalUnread } = useUnread();

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-pink-50 to-purple-100/80 text-purple-800 font-semibold shadow-2xs ring-1 ring-pink-200/70'
        : 'text-slate-600 hover:text-purple-700 hover:bg-pink-50/70'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-pink-100/90 shadow-[0_4px_24px_-12px_rgba(168,85,247,0.18)]">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 via-pink-500 to-purple-600 text-white font-bold text-sm flex items-center justify-center shadow-sm shadow-pink-200 group-hover:scale-105 transition-transform duration-200">
            M
          </span>
          <span className="font-display font-bold text-lg text-slate-900 tracking-tight">
            MERN
            <span className="bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
              App
            </span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/discover" className={navLinkClass}>
            Discover
          </NavLink>
          <NavLink to="/search" className={navLinkClass}>
            Search
          </NavLink>
          <NavLink to="/matches" className={navLinkClass}>
            Matches
          </NavLink>
          <NavLink to="/chat" className={navLinkClass}>
            <span className="inline-flex items-center gap-1.5">
              Chat
              {totalUnread > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white leading-none shadow-2xs">
                  {totalUnread}
                </span>
              )}
            </span>
          </NavLink>
          <NavLink to="/pricing" className={navLinkClass}>
            Pricing
          </NavLink>
          <NavLink to="/profile" className={navLinkClass}>
            Profile
          </NavLink>
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <NotificationBell />
          <Link
            to="/login"
            className="text-sm font-medium text-slate-700 hover:text-purple-700 hover:bg-pink-50/70 transition px-3.5 py-2 rounded-full"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className="px-4.5 py-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 text-white text-sm font-semibold hover:from-rose-600 hover:to-purple-700 transition-all shadow-sm shadow-pink-200/80 hover:shadow-md hover:shadow-purple-200/70"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-xl text-purple-700 bg-pink-50/80 hover:bg-purple-100/70 border border-pink-100 transition cursor-pointer"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden border-t border-pink-100 bg-white/95 backdrop-blur-md px-4 py-3 space-y-1 shadow-lg shadow-pink-100/40">
          <NavLink to="/" end className={({ isActive }) => `block ${navLinkClass({ isActive })}`} onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/discover" className={({ isActive }) => `block ${navLinkClass({ isActive })}`} onClick={() => setMenuOpen(false)}>
            Discover
          </NavLink>
          <NavLink to="/search" className={({ isActive }) => `block ${navLinkClass({ isActive })}`} onClick={() => setMenuOpen(false)}>
            Search
          </NavLink>
          <NavLink to="/matches" className={({ isActive }) => `block ${navLinkClass({ isActive })}`} onClick={() => setMenuOpen(false)}>
            Matches
          </NavLink>
          <NavLink to="/chat" className={({ isActive }) => `block ${navLinkClass({ isActive })}`} onClick={() => setMenuOpen(false)}>
            <span className="inline-flex items-center gap-1.5">
              Chat
              {totalUnread > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white leading-none">
                  {totalUnread}
                </span>
              )}
            </span>
          </NavLink>
          <NavLink to="/pricing" className={({ isActive }) => `block ${navLinkClass({ isActive })}`} onClick={() => setMenuOpen(false)}>
            Pricing
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => `block ${navLinkClass({ isActive })}`} onClick={() => setMenuOpen(false)}>
            Profile
          </NavLink>
          <NavLink to="/login" className={({ isActive }) => `block ${navLinkClass({ isActive })}`} onClick={() => setMenuOpen(false)}>
            Login
          </NavLink>
          <NavLink to="/signup" className={({ isActive }) => `block ${navLinkClass({ isActive })}`} onClick={() => setMenuOpen(false)}>
            Signup
          </NavLink>
        </div>
      )}
    </header>
  );
}

export default Navbar;
