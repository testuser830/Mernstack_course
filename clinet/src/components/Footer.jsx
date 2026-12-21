import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-purple-700 text-white font-bold text-sm flex items-center justify-center shadow-xs">
                M
              </span>
              <span className="font-bold text-lg text-gray-900 tracking-tight">
                MERN<span className="text-purple-700">App</span>
              </span>
            </Link>
            <p className="text-xs text-gray-500 mt-3 leading-relaxed">
              Full-stack social &amp; matching platform built with MongoDB, Express,
              React, Tailwind CSS, and Socket.io.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/discover" className="hover:text-purple-700 transition">
                  Discover Deck
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-purple-700 transition">
                  Search &amp; Filters
                </Link>
              </li>
              <li>
                <Link to="/matches" className="hover:text-purple-700 transition">
                  Your Matches
                </Link>
              </li>
              <li>
                <Link to="/chat" className="hover:text-purple-700 transition">
                  Real-Time Chat
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3">
              Account &amp; Plans
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/profile" className="hover:text-purple-700 transition">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-purple-700 transition">
                  Premium Plans
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-purple-700 transition">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-purple-700 transition">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3">
              Platform Stack
            </h3>
            <ul className="space-y-2 text-xs text-gray-500">
              <li>JWT Auth &amp; Cloudinary Uploads</li>
              <li>Socket.io Rooms &amp; Typing Status</li>
              <li>Nodemailer Email &amp; Toast Alerts</li>
              <li>Admin RBAC &amp; Stripe / Mock Plans</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} MERNApp. All rights reserved.</p>
          <p>Built with the MERN Stack (Modules 1&ndash;14)</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
