import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import NotificationBell from './NotificationBell';
import { useUnread } from '../context/unreadContext';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalUnread } = useUnread();

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? 'bg-purple-50 text-purple-700 font-semibold'
        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-purple-700 text-white font-bold text-sm flex items-center justify-center shadow-xs">
            M
          </span>
          <span className="font-bold text-lg text-gray-900 tracking-tight">
            MERN<span className="text-purple-700">App</span>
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
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-red-600 text-white leading-none">
                  {totalUnread}
                </span>
              )}
            </span>
          </NavLink>
          <NavLink to="/admin" className={navLinkClass}>
            Admin
          </NavLink>
          <NavLink to="/pricing" className={navLinkClass}>
            Pricing
          </NavLink>
          <NavLink to="/profile" className={navLinkClass}>
            Profile
          </NavLink>
          <NavLink to="/login" className={navLinkClass}>
            Login
          </NavLink>
          <NavLink to="/signup" className={navLinkClass}>
            Signup
          </NavLink>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <NotificationBell />
          <Link
            to="/login"
            className="text-sm font-medium text-gray-700 hover:text-purple-700 transition px-3 py-2"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className="px-4 py-2 rounded-lg bg-purple-700 text-white text-sm font-semibold hover:bg-purple-800 transition shadow-xs"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition cursor-pointer"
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
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1">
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
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-red-600 text-white leading-none">
                  {totalUnread}
                </span>
              )}
            </span>
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => `block ${navLinkClass({ isActive })}`} onClick={() => setMenuOpen(false)}>
            Admin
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
