import { useState } from 'react';
import { Link } from 'react-router-dom';

const FEATURES = [
  {
    title: 'Interactive Swipe Deck',
    desc: 'Browse curated profiles with smooth card swiping, Like/Pass actions, and Undo support.',
    to: '/discover',
    accent: 'from-rose-500 to-pink-500',
    bgSoft: 'bg-rose-50 text-rose-600 ring-rose-100',
    icon: 'swipe',
  },
  {
    title: 'Mutual Match Detection',
    desc: 'Instant "It\'s a Match!" celebration modal and dedicated Matches tab with activity stats.',
    to: '/matches',
    accent: 'from-pink-500 to-purple-500',
    bgSoft: 'bg-pink-50 text-pink-600 ring-pink-100',
    icon: 'heart',
  },
  {
    title: 'Real-Time Socket.io Chat',
    desc: 'Private match chat rooms, animated live typing indicator, unread badges, and MongoDB history.',
    to: '/chat',
    accent: 'from-purple-500 to-violet-600',
    bgSoft: 'bg-purple-50 text-purple-600 ring-purple-100',
    icon: 'chat',
  },
  {
    title: 'Smart Search & Filters',
    desc: 'Filter profiles by city, gender, age range, and interests with sorting and saved preferences.',
    to: '/search',
    accent: 'from-violet-500 to-pink-500',
    bgSoft: 'bg-violet-50 text-violet-600 ring-violet-100',
    icon: 'search',
  },
  {
    title: 'Notifications & Email Alerts',
    desc: 'Navbar bell unread counts, Toastify popups, and automated Nodemailer match emails.',
    to: '/matches',
    accent: 'from-rose-400 to-purple-500',
    bgSoft: 'bg-pink-50 text-rose-600 ring-pink-100',
    icon: 'bell',
  },
  {
    title: 'Plus & Gold Premium Plans',
    desc: 'Unlock Profile Boost, Unlimited Rewinds, and Priority Placement with server-verified plans.',
    to: '/pricing',
    accent: 'from-amber-400 to-rose-500',
    bgSoft: 'bg-purple-50 text-purple-700 ring-purple-100',
    icon: 'crown',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Set Up Your Profile',
    desc: 'Register securely with JWT, upload your Cloudinary avatar, and add your interests.',
    icon: 'profile',
  },
  {
    step: '02',
    title: 'Discover & Match',
    desc: 'Swipe right on profiles you like — mutual likes instantly create a match in MongoDB.',
    icon: 'spark',
  },
  {
    step: '03',
    title: 'Chat & Upgrade',
    desc: 'Message matched connections in real time or unlock Gold perks on the Pricing page.',
    icon: 'message',
  },
];

const SHOWCASE_PROFILES = [
  {
    name: 'Aanya, 24',
    city: 'Mumbai',
    tag: 'Design & Coffee',
    photo:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=480&q=80',
    initials: 'A',
    gradient: 'from-rose-200 via-pink-200 to-purple-200',
  },
  {
    name: 'Rohan, 26',
    city: 'Bengaluru',
    tag: 'Music & Travel',
    photo:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=480&q=80',
    initials: 'R',
    gradient: 'from-purple-200 via-fuchsia-100 to-pink-200',
  },
];

function HeartSvg({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function FeatureIcon({ type }) {
  const common = 'w-5 h-5';
  switch (type) {
    case 'swipe':
      return (
        <svg className={common} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
        </svg>
      );
    case 'heart':
      return <HeartSvg className={common} />;
    case 'chat':
      return (
        <svg className={common} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8m-8 4h5m-9 6l1.4-4.2A8 8 0 1120 12a8 8 0 01-11.8 7.04L4 20z" />
        </svg>
      );
    case 'search':
      return (
        <svg className={common} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      );
    case 'bell':
      return (
        <svg className={common} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2c0 .53-.21 1.04-.59 1.41L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      );
    case 'crown':
      return (
        <svg className={common} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 18h18M5 15l-2-8 5 4 4-6 4 6 5-4-2 8H5z" />
        </svg>
      );
    case 'profile':
      return (
        <svg className={common} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 7.5a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a7.5 7.5 0 0115 0" />
        </svg>
      );
    case 'spark':
      return (
        <svg className={common} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
        </svg>
      );
    default:
      return (
        <svg className={common} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3.75h6m-7.5 6.75l3-3h9.75A2.25 2.25 0 0021 13.5V6.75A2.25 2.25 0 0018.75 4.5H5.25A2.25 2.25 0 003 6.75v9.75A2.25 2.25 0 005.25 18.75z" />
        </svg>
      );
  }
}

function ProfileVisualCard({ profile }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="group relative rounded-2xl overflow-hidden border border-pink-100 bg-white shadow-sm hover:shadow-md transition-all duration-300">
      <div className={`relative h-36 sm:h-40 w-full bg-gradient-to-br ${profile.gradient} overflow-hidden`}>
        {!imgFailed ? (
          <img
            src={profile.photo}
            alt={profile.name}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="w-12 h-12 rounded-full bg-white/85 text-purple-700 font-display font-bold text-lg flex items-center justify-center shadow-xs">
              {profile.initials}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/15 to-transparent" />

        <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-rose-500 flex items-center justify-center shadow-xs">
          <HeartSvg className="w-3.5 h-3.5" />
        </span>

        <div className="absolute bottom-2.5 left-3 right-3 text-white">
          <p className="text-xs font-bold leading-tight truncate">{profile.name}</p>
          <p className="text-[10px] text-pink-100 truncate">
            {profile.city} &bull; {profile.tag}
          </p>
        </div>
      </div>
    </div>
  );
}

function Home() {
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  return (
    <main className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50 via-white to-purple-100/75 border-b border-pink-100/80 overflow-hidden">
        {/* Soft Ambient Orbs & Decorative Hearts */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-pink-200/40 blur-3xl" />
        <div className="pointer-events-none absolute top-16 -right-24 w-80 h-80 rounded-full bg-purple-200/45 blur-3xl" />
        <div className="pointer-events-none hidden sm:block absolute top-14 left-[44%] text-pink-300/70 animate-float-gentle">
          <HeartSvg className="w-6 h-6" />
        </div>
        <div className="pointer-events-none hidden lg:block absolute bottom-14 left-[50%] text-purple-300/70 animate-float-slow">
          <HeartSvg className="w-5 h-5" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-100/90 to-purple-100/90 border border-pink-200/70 text-purple-800 text-xs font-bold tracking-wide mb-5 shadow-2xs">
              <HeartSvg className="w-3.5 h-3.5 text-rose-500" />
              Full-Stack MERN Social Platform
            </span>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Discover Connections,{' '}
              <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Match &amp; Chat
              </span>{' '}
              in Real Time
            </h1>

            <p className="text-slate-600 text-base sm:text-lg mt-5 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              A complete MERN Stack experience featuring swipe discovery, mutual match
              alerts, Socket.io live chat, smart filters, and premium memberships.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              {isLoggedIn ? (
                <>
                  <Link
                    to="/discover"
                    className="px-6 py-3.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 text-white text-sm font-semibold hover:from-rose-600 hover:to-purple-700 transition-all shadow-md shadow-pink-200/80 hover:-translate-y-0.5"
                  >
                    Open Discover
                  </Link>
                  <Link
                    to="/matches"
                    className="px-6 py-3.5 rounded-full bg-white border border-pink-200 text-slate-800 text-sm font-semibold hover:border-purple-300 hover:text-purple-700 hover:bg-pink-50/40 transition-all shadow-xs"
                  >
                    View Matches
                  </Link>
                  <Link
                    to="/pricing"
                    className="px-5 py-3.5 rounded-full bg-gradient-to-r from-amber-50 to-pink-50 border border-amber-200/80 text-amber-900 text-sm font-semibold hover:from-amber-100 hover:to-pink-100 transition-all"
                  >
                    Premium Plans
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/signup"
                    className="px-7 py-3.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 text-white text-sm font-semibold hover:from-rose-600 hover:to-purple-700 transition-all shadow-md shadow-pink-200/80 hover:-translate-y-0.5"
                  >
                    Get Started Free
                  </Link>
                  <Link
                    to="/login"
                    className="px-6 py-3.5 rounded-full bg-white border border-pink-200 text-slate-800 text-sm font-semibold hover:border-purple-300 hover:text-purple-700 hover:bg-pink-50/40 transition-all shadow-xs"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/pricing"
                    className="px-5 py-3.5 rounded-full text-purple-700 text-sm font-semibold hover:bg-purple-50/80 transition-colors"
                  >
                    View Pricing &rarr;
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Right Preview Card */}
          <div className="lg:col-span-5 relative">
            {/* Soft Lavender Backplate */}
            <div className="hidden sm:block absolute -inset-2 rounded-3xl bg-gradient-to-br from-pink-200/60 to-purple-200/60 -rotate-2 blur-[1px]" />

            {/* Floating Heart Pill */}
            <div className="hidden sm:flex absolute -top-4 -right-2 z-20 items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-pink-200 shadow-md shadow-pink-100 text-rose-600 text-xs font-bold animate-float-slow">
              <HeartSvg className="w-3.5 h-3.5" />
              <span>Real-Time Match</span>
            </div>

            <div className="relative z-10 bg-white/95 backdrop-blur-md border border-pink-100 rounded-3xl shadow-[0_20px_50px_-15px_rgba(168,85,247,0.22)] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-pink-100/80 pb-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-purple-600 text-white font-bold flex items-center justify-center shadow-xs">
                    M
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900">MERNApp Live</p>
                    <p className="text-xs text-emerald-600 font-medium inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Socket.io &amp; MongoDB Connected
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-100 to-pink-100 text-amber-900 text-[11px] font-bold border border-amber-200/70">
                  GOLD READY
                </span>
              </div>

              {/* Profile Card Visual Grid */}
              <div className="grid grid-cols-2 gap-3">
                {SHOWCASE_PROFILES.map((profile) => (
                  <ProfileVisualCard key={profile.name} profile={profile} />
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="p-3 rounded-2xl bg-gradient-to-b from-pink-50 to-purple-50/70 border border-pink-100/80">
                  <p className="text-base font-extrabold text-purple-700">Live</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">Socket Chat</p>
                </div>
                <div className="p-3 rounded-2xl bg-purple-50/60 border border-purple-100/80">
                  <p className="text-base font-extrabold text-slate-900">JWT</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">RBAC Auth</p>
                </div>
                <div className="p-3 rounded-2xl bg-rose-50/70 border border-rose-100/80">
                  <p className="text-base font-extrabold text-rose-600">Instant</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">Match Alerts</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-pink-50/80 via-white to-purple-50/80 border border-pink-100 text-xs text-slate-600 flex items-center justify-between gap-2">
                <span>Smart Filters &bull; Email Alerts &bull; Admin Panel</span>
                <Link
                  to="/search"
                  className="text-purple-700 font-semibold hover:text-rose-600 hover:underline shrink-0"
                >
                  Explore
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-pink-50 text-rose-600 border border-pink-100 text-[11px] font-bold uppercase tracking-wider mb-3">
            Simple Flow
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            How MERNApp Works
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Start connecting in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="group bg-white border border-pink-100 rounded-3xl p-6 shadow-xs hover:shadow-lg hover:shadow-pink-100/60 hover:border-purple-200 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <span className="inline-block text-xs font-extrabold px-3 py-1 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 text-purple-800">
                  STEP {item.step}
                </span>
                <span className="w-10 h-10 rounded-2xl bg-pink-50 text-rose-500 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-rose-500 group-hover:to-purple-600 group-hover:text-white transition-all duration-300">
                  <FeatureIcon type={item.icon} />
                </span>
              </div>
              <h3 className="font-display text-base font-bold text-slate-900 mt-4">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Grid */}
      <section className="bg-gradient-to-b from-pink-50/55 via-purple-50/45 to-white border-y border-pink-100/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-purple-100/80 text-purple-700 border border-purple-200/60 text-[11px] font-bold uppercase tracking-wider mb-3">
              Platform Features
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Everything Included
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Explore every module built across this full-stack MERN application.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <Link
                key={f.title}
                to={f.to}
                className="group bg-white border border-pink-100 rounded-3xl p-6 shadow-xs hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-2xl ring-1 ${f.bgSoft} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300`}
                  >
                    <FeatureIcon type={f.icon} />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-purple-800 transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{f.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 group-hover:text-purple-700 mt-5 transition-colors">
                  Open <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="relative overflow-hidden bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl shadow-pink-200/70">
          <div className="pointer-events-none absolute -top-12 -left-10 w-44 h-44 rounded-full bg-white/10 blur-xl" />
          <div className="pointer-events-none absolute -bottom-12 -right-10 w-52 h-52 rounded-full bg-purple-300/20 blur-xl" />
          <div className="pointer-events-none hidden sm:block absolute top-6 right-10 text-white/20">
            <HeartSvg className="w-12 h-12" />
          </div>

          <div className="relative z-10">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Ready to Explore MERNApp?
            </h2>
            <p className="text-sm sm:text-base text-pink-50 mt-2.5 max-w-xl mx-auto">
              Jump straight into Discover to match with profiles or check out Plus &amp; Gold
              membership plans.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <Link
                to={isLoggedIn ? '/discover' : '/signup'}
                className="px-7 py-3 rounded-full bg-white text-purple-800 font-bold text-sm hover:bg-pink-50 transition-all shadow-md hover:-translate-y-0.5"
              >
                {isLoggedIn ? 'Go to Discover' : 'Create Free Account'}
              </Link>
              <Link
                to="/pricing"
                className="px-7 py-3 rounded-full border border-white/45 bg-white/10 backdrop-blur-xs text-white font-semibold text-sm hover:bg-white/20 transition-all"
              >
                View Plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
