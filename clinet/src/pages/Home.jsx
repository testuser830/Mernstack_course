import { Link } from 'react-router-dom';

const FEATURES = [
  {
    title: 'Interactive Swipe Deck',
    desc: 'Browse curated profiles with smooth card swiping, Like/Pass actions, and Undo support.',
    to: '/discover',
  },
  {
    title: 'Mutual Match Detection',
    desc: 'Instant "It\'s a Match!" celebration modal and dedicated Matches tab with activity stats.',
    to: '/matches',
  },
  {
    title: 'Real-Time Socket.io Chat',
    desc: 'Private match chat rooms, animated live typing indicator, unread badges, and MongoDB history.',
    to: '/chat',
  },
  {
    title: 'Smart Search & Filters',
    desc: 'Filter profiles by city, gender, age range, and interests with sorting and saved preferences.',
    to: '/search',
  },
  {
    title: 'Notifications & Email Alerts',
    desc: 'Navbar bell unread counts, Toastify popups, and automated Nodemailer match emails.',
    to: '/matches',
  },
  {
    title: 'Plus & Gold Premium Plans',
    desc: 'Unlock Profile Boost, Unlimited Rewinds, and Priority Placement with server-verified plans.',
    to: '/pricing',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Set Up Your Profile',
    desc: 'Register securely with JWT, upload your Cloudinary avatar, and add your interests.',
  },
  {
    step: '02',
    title: 'Discover & Match',
    desc: 'Swipe right on profiles you like — mutual likes instantly create a match in MongoDB.',
  },
  {
    step: '03',
    title: 'Chat & Upgrade',
    desc: 'Message matched connections in real time or unlock Gold perks on the Pricing page.',
  },
];

function Home() {
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-purple-50/80 via-white to-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <span className="inline-block px-3.5 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold tracking-wide mb-4">
              Full-Stack MERN Social Platform
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Discover Connections,{' '}
              <span className="text-purple-700">Match &amp; Chat</span> in Real Time
            </h1>
            <p className="text-gray-600 text-base sm:text-lg mt-4 max-w-xl mx-auto lg:mx-0">
              A complete MERN Stack experience featuring swipe discovery, mutual match
              alerts, Socket.io live chat, smart filters, and premium memberships.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              {isLoggedIn ? (
                <>
                  <Link
                    to="/discover"
                    className="px-6 py-3 rounded-xl bg-purple-700 text-white text-sm font-semibold hover:bg-purple-800 transition shadow-sm"
                  >
                    Open Discover
                  </Link>
                  <Link
                    to="/matches"
                    className="px-6 py-3 rounded-xl bg-white border border-gray-300 text-gray-800 text-sm font-semibold hover:border-purple-300 hover:text-purple-700 transition"
                  >
                    View Matches
                  </Link>
                  <Link
                    to="/pricing"
                    className="px-5 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm font-semibold hover:bg-amber-100 transition"
                  >
                    Premium Plans
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/signup"
                    className="px-6 py-3 rounded-xl bg-purple-700 text-white text-sm font-semibold hover:bg-purple-800 transition shadow-sm"
                  >
                    Get Started Free
                  </Link>
                  <Link
                    to="/login"
                    className="px-6 py-3 rounded-xl bg-white border border-gray-300 text-gray-800 text-sm font-semibold hover:border-purple-300 hover:text-purple-700 transition"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/pricing"
                    className="px-5 py-3 rounded-xl text-purple-700 text-sm font-semibold hover:bg-purple-50 transition"
                  >
                    View Pricing &rarr;
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Right Preview Card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-purple-100 rounded-2xl shadow-lg p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-700 text-white font-bold flex items-center justify-center">
                    M
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">MERNApp Live</p>
                    <p className="text-xs text-green-600 font-medium">
                      Socket.io &amp; MongoDB Connected
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
                  GOLD READY
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-purple-50/70">
                  <p className="text-lg font-extrabold text-purple-700">Live</p>
                  <p className="text-[11px] text-gray-600 mt-0.5">Socket Chat</p>
                </div>
                <div className="p-3 rounded-xl bg-gray-50">
                  <p className="text-lg font-extrabold text-gray-900">JWT</p>
                  <p className="text-[11px] text-gray-600 mt-0.5">RBAC Auth</p>
                </div>
                <div className="p-3 rounded-xl bg-green-50/70">
                  <p className="text-lg font-extrabold text-green-700">Instant</p>
                  <p className="text-[11px] text-gray-600 mt-0.5">Match Alerts</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 text-xs text-gray-600 flex items-center justify-between">
                <span>Smart Filters &bull; Email Alerts &bull; Admin Panel</span>
                <Link to="/search" className="text-purple-700 font-semibold hover:underline">
                  Explore
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl font-bold text-gray-900">How MERNApp Works</h2>
          <p className="text-sm text-gray-500 mt-2">
            Start connecting in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs"
            >
              <span className="inline-block text-xs font-extrabold px-2.5 py-1 rounded-lg bg-purple-100 text-purple-800">
                STEP {item.step}
              </span>
              <h3 className="text-base font-bold text-gray-900 mt-3">{item.title}</h3>
              <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Grid */}
      <section className="bg-gray-50/70 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl font-bold text-gray-900">Everything Included</h2>
            <p className="text-sm text-gray-500 mt-2">
              Explore every module built across this full-stack MERN application.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <Link
                key={f.title}
                to={f.to}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs hover:border-purple-300 hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-gray-900">{f.title}</h3>
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">{f.desc}</p>
                </div>
                <span className="text-xs font-semibold text-purple-700 mt-4 inline-block">
                  Open &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="bg-purple-700 rounded-2xl p-8 sm:p-10 text-center text-white shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Ready to Explore MERNApp?
          </h2>
          <p className="text-sm sm:text-base text-purple-100 mt-2 max-w-xl mx-auto">
            Jump straight into Discover to match with profiles or check out Plus &amp; Gold
            membership plans.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to={isLoggedIn ? '/discover' : '/signup'}
              className="px-6 py-2.5 rounded-xl bg-white text-purple-800 font-bold text-sm hover:bg-purple-50 transition"
            >
              {isLoggedIn ? 'Go to Discover' : 'Create Free Account'}
            </Link>
            <Link
              to="/pricing"
              className="px-6 py-2.5 rounded-xl border border-purple-400 text-white font-semibold text-sm hover:bg-purple-600 transition"
            >
              View Plans
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
