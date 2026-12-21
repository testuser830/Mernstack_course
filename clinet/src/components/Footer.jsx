import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white via-pink-50/35 to-purple-50/60 border-t border-pink-100 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2.5 group">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 via-pink-500 to-purple-600 text-white font-bold text-sm flex items-center justify-center shadow-sm shadow-pink-200 group-hover:scale-105 transition-transform">
                M
              </span>
              <span className="font-display font-bold text-lg text-slate-900 tracking-tight">
                MERN
                <span className="bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
                  App
                </span>
              </span>
            </Link>
            <p className="text-xs text-slate-500 mt-3.5 leading-relaxed">
              Full-stack social &amp; matching platform built with MongoDB, Express,
              React, Tailwind CSS, and Socket.io.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-900 mb-3.5">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/discover" className="hover:text-rose-600 transition-colors">
                  Discover Deck
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-rose-600 transition-colors">
                  Search &amp; Filters
                </Link>
              </li>
              <li>
                <Link to="/matches" className="hover:text-rose-600 transition-colors">
                  Your Matches
                </Link>
              </li>
              <li>
                <Link to="/chat" className="hover:text-rose-600 transition-colors">
                  Real-Time Chat
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-900 mb-3.5">
              Account &amp; Plans
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/profile" className="hover:text-rose-600 transition-colors">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-rose-600 transition-colors">
                  Premium Plans
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-rose-600 transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-rose-600 transition-colors">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-900 mb-3.5">
              Platform Stack
            </h3>
            <ul className="space-y-2 text-xs text-slate-500">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span>JWT Auth &amp; Cloudinary Uploads</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span>Socket.io Rooms &amp; Typing Status</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                <span>Nodemailer Email &amp; Toast Alerts</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                <span>Admin RBAC &amp; Stripe / Mock Plans</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-pink-100/90 mt-9 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} MERNApp. All rights reserved.</p>
          <p className="text-purple-500/80 font-medium">
            Built with the MERN Stack (Modules 1&ndash;14)
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
