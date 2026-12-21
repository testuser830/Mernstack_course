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
        ? 'bg-[#EDE9FE] text-[#292338] font-semibold shadow-2xs'
        : 'text-[#292338]/75 hover:text-[#292338] hover:bg-[#FCE7F3]/55'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#FCE7F3] shadow-[0_6px_24px_-14px_rgba(139,92,246,0.2)]">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: MERNApp Logo with Heart Symbol */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D94691] to-[#8B5CF6] text-white flex items-center justify-center shadow-sm shadow-[#FCE7F3] group-hover:scale-105 transition-transform duration-200">
            <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </span>
          <span className="font-display font-bold text-xl text-[#292338] tracking-tight">
            MERN
            <span className="bg-gradient-to-r from-[#D94691] to-[#8B5CF6] bg-clip-text text-transparent">
              App
            </span>
          </span>
        </Link>

        {/* Center: Navigation Links */}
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
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-gradient-to-r from-[#D94691] to-[#8B5CF6] text-white leading-none">
                  {totalUnread}
                </span>
              )}
            </span>
          </NavLink>
          <NavLink to="/pricing" className={navLinkClass}>
            Pricing
          </NavLink>
        </div>

        {/* Right: Notifications, Profile, Sign In / Get Started */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <NotificationBell />
          <NavLink to="/profile" className={navLinkClass}>
            Profile
          </NavLink>
          <Link
            to="/login"
            className="text-sm font-semibold text-[#292338]/80 hover:text-[#D94691] hover:bg-[#FCE7F3]/50 transition px-3.5 py-2 rounded-full"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D94691] to-[#8B5CF6] text-white text-sm font-semibold hover:opacity-95 transition-all shadow-sm shadow-[#D94691]/25 hover:shadow-md hover:-translate-y-0.5"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-xl text-[#292338] bg-[#EDE9FE]/70 hover:bg-[#FCE7F3] transition cursor-pointer"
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
        <div className="md:hidden border-t border-[#FCE7F3] bg-white px-4 py-3 space-y-1 shadow-lg shadow-[#8B5CF6]/10">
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
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-gradient-to-r from-[#D94691] to-[#8B5CF6] text-white leading-none">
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
          <div className="pt-2 border-t border-[#FCE7F3] flex items-center gap-2">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center py-2.5 rounded-full border border-[#EDE9FE] text-sm font-semibold text-[#292338]"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center py-2.5 rounded-full bg-gradient-to-r from-[#D94691] to-[#8B5CF6] text-sm font-semibold text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
