import { useState } from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const [legalDoc, setLegalDoc] = useState(null);

  return (
    <footer className="bg-gradient-to-b from-white via-[#FCE7F3]/25 to-[#EDE9FE]/45 border-t border-[#FCE7F3] mt-auto text-[#292338]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: MERNApp logo and description */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 group">
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D94691] to-[#8B5CF6] text-white flex items-center justify-center shadow-sm shadow-[#FCE7F3] group-hover:scale-105 transition-transform">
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
            <p className="text-xs text-[#292338]/70 mt-3.5 leading-relaxed">
              Where beautiful connections begin. Built with MongoDB, Express, React,
              Tailwind CSS, and Socket.io for genuine conversations in real time.
            </p>
          </div>

          {/* Column 2: Explore links */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#292338] mb-3.5">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#292338]/75">
              <li>
                <Link to="/discover" className="hover:text-[#D94691] transition-colors">
                  Discover Profiles
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-[#D94691] transition-colors">
                  Search &amp; Filters
                </Link>
              </li>
              <li>
                <Link to="/matches" className="hover:text-[#D94691] transition-colors">
                  Your Matches
                </Link>
              </li>
              <li>
                <Link to="/chat" className="hover:text-[#D94691] transition-colors">
                  Real-Time Chat
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Account and Membership */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#292338] mb-3.5">
              Account and Membership
            </h3>
            <ul className="space-y-2.5 text-sm text-[#292338]/75">
              <li>
                <Link to="/profile" className="hover:text-[#8B5CF6] transition-colors">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#8B5CF6] transition-colors">
                  Membership Plans
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#8B5CF6] transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-[#8B5CF6] transition-colors">
                  Create Free Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Help and Support */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#292338] mb-3.5">
              Help and Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#292338]/75">
              <li>
                <a href="/#how-it-works" className="hover:text-[#D94691] transition-colors">
                  How MERNApp Works
                </a>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#D94691] transition-colors">
                  Plus &amp; Gold Benefits
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-[#D94691] transition-colors">
                  Safety &amp; Privacy Controls
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@mernapp.com"
                  className="hover:text-[#D94691] transition-colors"
                >
                  support@mernapp.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar: Privacy Policy, Terms & Conditions, Copyright, Social icons */}
        <div className="border-t border-[#FCE7F3] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#292338]/65">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <p>&copy; {new Date().getFullYear()} MERNApp. All rights reserved.</p>
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="hover:text-[#D94691] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="hover:text-[#D94691] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/testuser830/Mernstack_course"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 rounded-full bg-white border border-[#EDE9FE] flex items-center justify-center text-[#292338]/75 hover:text-[#8B5CF6] hover:border-[#8B5CF6]/40 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full bg-white border border-[#FCE7F3] flex items-center justify-center text-[#292338]/75 hover:text-[#D94691] hover:border-[#D94691]/40 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full bg-white border border-[#EDE9FE] flex items-center justify-center text-[#292338]/75 hover:text-[#8B5CF6] hover:border-[#8B5CF6]/40 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {legalDoc && (
        <div
          className="fixed inset-0 z-50 bg-[#292338]/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 border border-[#FCE7F3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-xl font-bold text-[#292338]">
              {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <p className="text-sm text-[#292338]/75 mt-3 leading-relaxed">
              {legalDoc === 'privacy'
                ? 'Your profile data, contact visibility settings, and match conversations are encrypted in transit and controlled by your privacy preferences inside Profile & Notifications.'
                : 'By creating an account on MERNApp, you agree to maintain respectful communication, authentic profile information, and comply with community safety moderation.'}
            </p>
            <button
              type="button"
              onClick={() => setLegalDoc(null)}
              className="mt-5 w-full py-2.5 rounded-full bg-gradient-to-r from-[#D94691] to-[#8B5CF6] text-white text-sm font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}

export default Footer;
