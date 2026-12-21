import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';
import { fetchDiscoveryFeed, sendSwipeAction } from '../api/discoveryService';
import MatchModal from '../components/MatchModal';

const HERO_FALLBACK_CARDS = [
  {
    _id: 'preview-1',
    name: 'Aanya Sharma',
    age: 24,
    city: 'Mumbai',
    bio: 'UI designer who loves sunset coffee walks and indie music.',
    interests: ['Design', 'Travel', 'Coffee'],
    avatarUrl:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
    isPreviewOnly: true,
  },
  {
    _id: 'preview-2',
    name: 'Rohan Kapoor',
    age: 26,
    city: 'Bengaluru',
    bio: 'Product engineer exploring bookstores and weekend trails.',
    interests: ['Music', 'Hiking', 'Photography'],
    avatarUrl:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    isPreviewOnly: true,
  },
  {
    _id: 'preview-3',
    name: 'Meera Nair',
    age: 25,
    city: 'Delhi',
    bio: 'Art curator seeking thoughtful conversations and genuine warmth.',
    interests: ['Art', 'Yoga', 'Cinema'],
    avatarUrl:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    isPreviewOnly: true,
  },
];

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Create Profile',
    desc: 'Build an authentic profile with your photos, interests, and privacy controls in minutes.',
    to: '/profile',
    cta: 'Set Up Profile',
  },
  {
    step: '02',
    title: 'Find Matches',
    desc: 'Browse curated profiles, apply smart filters, and discover mutual sparks effortlessly.',
    to: '/discover',
    cta: 'Open Discover',
  },
  {
    step: '03',
    title: 'Start Chatting',
    desc: 'Connect instantly inside private real-time chat rooms with live typing indicators.',
    to: '/chat',
    cta: 'Go to Chat',
  },
];

const WHY_CHOOSE = [
  {
    title: 'Smart Matching',
    desc: 'Mutual-like matching engine highlights authentic connections with zero duplicate clutter.',
    icon: 'heart',
    tone: 'bg-[#FCE7F3]/75 border-[#FCE7F3]',
    iconBg: 'bg-white text-[#D94691]',
  },
  {
    title: 'Advanced Filters',
    desc: 'Narrow your discovery by city, age range, gender, and shared interests seamlessly.',
    icon: 'sliders',
    tone: 'bg-[#EDE9FE]/75 border-[#EDE9FE]',
    iconBg: 'bg-white text-[#8B5CF6]',
  },
  {
    title: 'Real-Time Chat',
    desc: 'Instant Socket.io rooms, live typing indicators, unread badges, and full message history.',
    icon: 'message',
    tone: 'bg-[#FCE7F3]/75 border-[#FCE7F3]',
    iconBg: 'bg-white text-[#D94691]',
  },
  {
    title: 'Instant Notifications',
    desc: 'Stay in sync with Toastify alerts, unread bell badges, and Nodemailer match emails.',
    icon: 'bell',
    tone: 'bg-[#EDE9FE]/75 border-[#EDE9FE]',
    iconBg: 'bg-white text-[#8B5CF6]',
  },
  {
    title: 'Verified Profiles',
    desc: 'JWT-authenticated sessions, bcrypt protection, and active admin moderation keep things safe.',
    icon: 'shield',
    tone: 'bg-[#FCE7F3]/75 border-[#FCE7F3]',
    iconBg: 'bg-white text-[#D94691]',
  },
  {
    title: 'Premium Benefits',
    desc: 'Upgrade seamlessly to Plus or Gold for Profile Boosts, Unlimited Rewinds, and Priority view.',
    icon: 'crown',
    tone: 'bg-[#EDE9FE]/75 border-[#EDE9FE]',
    iconBg: 'bg-white text-[#8B5CF6]',
  },
];

function HeartIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function VerifiedBadge({ compact = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-xs text-[#8B5CF6] border border-[#EDE9FE] font-semibold shadow-2xs ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]'
      }`}
    >
      <svg className="w-3 h-3 text-[#8B5CF6]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
          clipRule="evenodd"
        />
      </svg>
      Verified
    </span>
  );
}

function FeatureGlyph({ name }) {
  const cls = 'w-5 h-5';
  switch (name) {
    case 'heart':
      return <HeartIcon className={cls} />;
    case 'sliders':
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.9} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
        </svg>
      );
    case 'message':
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.9} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
        </svg>
      );
    case 'bell':
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.9} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
        </svg>
      );
    case 'shield':
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.9} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      );
    default:
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.9} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 18h18M5 15l-2-8 5 4 4-6 4 6 5-4-2 8H5z" />
        </svg>
      );
  }
}

function AvatarImage({ src, name, className = 'w-full h-full object-cover' }) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name || 'Profile'}
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#FCE7F3] via-white to-[#EDE9FE] flex items-center justify-center">
      <span className="w-16 h-16 rounded-full bg-white/90 text-[#8B5CF6] font-display font-bold text-2xl flex items-center justify-center shadow-sm border border-[#FCE7F3]">
        {name?.[0]?.toUpperCase() || 'M'}
      </span>
    </div>
  );
}

function getCurrentUserId(token) {
  try {
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.id || null;
  } catch {
    return null;
  }
}

function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const isLoggedIn = Boolean(token);
  const currentUserId = getCurrentUserId(token);

  const [communityUsers, setCommunityUsers] = useState([]);
  const [discoverProfiles, setDiscoverProfiles] = useState([]);
  const [plans, setPlans] = useState([]);
  const [currentProfile, setCurrentProfile] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);

  const [heroIndex, setHeroIndex] = useState(0);
  const [likedIds, setLikedIds] = useState([]);
  const [processingPlan, setProcessingPlan] = useState('');
  const [matchedUser, setMatchedUser] = useState(null);

  // Genuine testimonials only — hidden until user-submitted stories exist in DB
  const genuineStories = [];

  useEffect(() => {
    let active = true;

    const loadHomeData = async () => {
      const requests = [
        api.get('/users').catch(() => ({ data: { users: [] } })),
        api.get('/payments/plans').catch(() => ({ data: { plans: [] } })),
      ];

      if (isLoggedIn) {
        requests.push(fetchDiscoveryFeed().catch(() => []));
        requests.push(api.get('/users/profile').catch(() => ({ data: { user: null } })));
      }

      const [usersRes, plansRes, feedRes, profileRes] = await Promise.all(requests);
      if (!active) return;

      setCommunityUsers(usersRes?.data?.users || []);
      setPlans(plansRes?.data?.plans || []);
      if (isLoggedIn) {
        setDiscoverProfiles(feedRes || []);
        setCurrentProfile(profileRes?.data?.user || null);
      }
      setDataLoaded(true);
    };

    loadHomeData();
    return () => {
      active = false;
    };
  }, [isLoggedIn]);

  // Real database statistics — strictly computed from MongoDB records (zero fake numbers)
  const dbStats = useMemo(() => {
    const activeMembersList = communityUsers.filter((u) => !u.isBlocked);
    const activeMembers = activeMembersList.length;
    const verifiedProfiles = activeMembersList.filter((u) => Boolean(u.avatarUrl)).length;

    let dailyConnections = 0;
    const likeSetByUser = new Map();
    activeMembersList.forEach((u) => {
      const likes = (u.likedUsers || []).map((id) => String(id));
      dailyConnections += likes.length;
      likeSetByUser.set(String(u._id), new Set(likes));
    });

    let successfulMatches = 0;
    const ids = Array.from(likeSetByUser.keys());
    for (let i = 0; i < ids.length; i += 1) {
      for (let j = i + 1; j < ids.length; j += 1) {
        const aLikesB = likeSetByUser.get(ids[i])?.has(ids[j]);
        const bLikesA = likeSetByUser.get(ids[j])?.has(ids[i]);
        if (aLikesB && bLikesA) {
          successfulMatches += 1;
        }
      }
    }

    return [
      { label: 'Active Members', value: dataLoaded ? activeMembers : '—' },
      { label: 'Successful Matches', value: dataLoaded ? successfulMatches : '—' },
      { label: 'Daily Connections', value: dataLoaded ? dailyConnections : '—' },
      { label: 'Verified Profiles', value: dataLoaded ? verifiedProfiles : '—' },
    ];
  }, [communityUsers, dataLoaded]);

  // Featured profiles (4 cards): prefer Discover feed when logged in, otherwise real non-blocked DB users
  const featuredProfiles = useMemo(() => {
    const baseList =
      discoverProfiles.length > 0
        ? discoverProfiles
        : communityUsers.filter(
            (u) => !u.isBlocked && u.role !== 'admin' && String(u._id) !== String(currentUserId)
          );
    return baseList.slice(0, 4);
  }, [discoverProfiles, communityUsers, currentUserId]);

  // Hero overlapping card deck (prefers real profiles with photos, smoothly supplemented by visual preview cards)
  const heroCards = useMemo(() => {
    const dbWithPhotos = featuredProfiles.filter((u) => Boolean(u.avatarUrl));
    const merged = [...dbWithPhotos, ...HERO_FALLBACK_CARDS];
    return merged.slice(0, 3);
  }, [featuredProfiles]);

  const activeHeroCard = heroCards[heroIndex % heroCards.length] || HERO_FALLBACK_CARDS[0];
  const leftBackCard = heroCards[(heroIndex + 1) % heroCards.length] || HERO_FALLBACK_CARDS[1];
  const rightBackCard = heroCards[(heroIndex + 2) % heroCards.length] || HERO_FALLBACK_CARDS[2];

  const handleFeaturedLike = async (profile) => {
    if (!profile?._id || profile.isPreviewOnly) {
      setHeroIndex((prev) => prev + 1);
      return;
    }

    if (!isLoggedIn) {
      toast.info('Please sign in to like profiles and match!');
      navigate('/login');
      return;
    }

    if (likedIds.includes(profile._id)) return;

    try {
      setLikedIds((prev) => [...prev, profile._id]);
      const res = await sendSwipeAction(profile._id, 'right');
      if (res.isMatch && res.matchedUser) {
        setMatchedUser(res.matchedUser);
      } else {
        toast.success(`Liked ${profile.name}!`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to send like right now.');
    }
  };

  const handleHeroSwipePreview = async (direction) => {
    if (
      direction === 'right' &&
      isLoggedIn &&
      activeHeroCard &&
      !activeHeroCard.isPreviewOnly
    ) {
      await handleFeaturedLike(activeHeroCard);
    } else if (direction === 'right') {
      toast.info(`Liked ${activeHeroCard.name}! Explore Discover to swipe real matches.`);
    }
    setHeroIndex((prev) => prev + 1);
  };

  const handlePlanCheckout = async (planId) => {
    if (!isLoggedIn) {
      toast.info('Please sign in first to upgrade your membership.');
      navigate('/login');
      return;
    }

    try {
      setProcessingPlan(planId);
      const checkout = await api.post('/payments/create-checkout', { planId });
      if (checkout.data.mode === 'stripe' && checkout.data.checkoutUrl) {
        window.location.assign(checkout.data.checkoutUrl);
        return;
      }

      const confirmed = await api.post('/payments/confirm', {
        planId,
        sessionId: checkout.data.sessionId,
      });
      setCurrentProfile(confirmed.data.user);
      toast.success(confirmed.data.message || 'Membership upgraded!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Checkout failed.');
    } finally {
      setProcessingPlan('');
    }
  };

  return (
    <main className="bg-white text-[#292338] overflow-x-hidden">
      <MatchModal matchedUser={matchedUser} onClose={() => setMatchedUser(null)} />

      {/* Section 02 — Hero Section */}
      <section className="relative bg-gradient-to-br from-[#FCE7F3]/65 via-white to-[#EDE9FE]/75 border-b border-[#FCE7F3] overflow-hidden">
        {/* Ambient Romantic Blobs */}
        <div className="pointer-events-none absolute -top-24 -left-20 w-80 h-80 rounded-full bg-[#FCE7F3] opacity-70 blur-3xl" />
        <div className="pointer-events-none absolute top-20 -right-24 w-96 h-96 rounded-full bg-[#EDE9FE] opacity-80 blur-3xl" />

        {/* Subtle Floating Hearts */}
        <div className="pointer-events-none hidden md:block absolute top-16 left-[48%] text-[#D94691]/40 animate-float-gentle">
          <HeartIcon className="w-6 h-6" />
        </div>
        <div className="pointer-events-none hidden lg:block absolute bottom-16 left-[52%] text-[#8B5CF6]/40 animate-float-slow">
          <HeartIcon className="w-5 h-5" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#FCE7F3] text-[#D94691] text-[11px] font-bold tracking-[0.12em] uppercase shadow-2xs mb-5">
              <HeartIcon className="w-3.5 h-3.5" />
              MEANINGFUL CONNECTIONS START HERE
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#292338] leading-[1.1] tracking-tight">
              Where Beautiful{' '}
              <span className="bg-gradient-to-r from-[#D94691] to-[#8B5CF6] bg-clip-text text-transparent">
                Connections
              </span>{' '}
              Begin.
            </h1>

            <p className="text-[#292338]/75 text-base sm:text-lg mt-5 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Discover genuine people, build meaningful relationships, and find someone who
              makes every moment special.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <Link
                to="/discover"
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D94691] to-[#8B5CF6] text-white text-sm font-semibold shadow-lg shadow-[#D94691]/25 hover:opacity-95 hover:-translate-y-0.5 transition-all"
              >
                Discover Matches
              </Link>
              <Link
                to="/signup"
                className="px-7 py-3.5 rounded-full bg-white border border-[#EDE9FE] text-[#292338] text-sm font-semibold hover:border-[#D94691]/50 hover:bg-[#FCE7F3]/40 transition-all shadow-xs"
              >
                Create Free Account
              </Link>
            </div>

            {/* Social Proof Pills */}
            <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-medium text-[#292338]/70">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D94691]" />
                Active community
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                Verified profiles
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Meaningful connections
              </span>
            </div>
          </div>

          {/* Right Column: 3 Overlapping Dating Profile Cards */}
          <div className="lg:col-span-6 flex items-center justify-center py-6">
            <div className="relative w-full max-w-[340px] sm:max-w-[370px] h-[440px]">
              {/* Back Left Card */}
              <div className="hidden sm:block absolute top-6 -left-10 w-56 h-80 rounded-3xl overflow-hidden bg-white border border-[#FCE7F3] shadow-lg -rotate-10 opacity-85 transition-transform duration-500">
                <AvatarImage src={leftBackCard.avatarUrl} name={leftBackCard.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292338]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-display font-bold text-sm truncate">
                    {leftBackCard.name}
                    {leftBackCard.age ? `, ${leftBackCard.age}` : ''}
                  </p>
                  <p className="text-[11px] text-[#FCE7F3] truncate">
                    {leftBackCard.city || 'India'}
                  </p>
                </div>
              </div>

              {/* Back Right Card */}
              <div className="hidden sm:block absolute top-8 -right-10 w-56 h-80 rounded-3xl overflow-hidden bg-white border border-[#EDE9FE] shadow-lg rotate-10 opacity-85 transition-transform duration-500">
                <AvatarImage src={rightBackCard.avatarUrl} name={rightBackCard.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292338]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-display font-bold text-sm truncate">
                    {rightBackCard.name}
                    {rightBackCard.age ? `, ${rightBackCard.age}` : ''}
                  </p>
                  <p className="text-[11px] text-[#EDE9FE] truncate">
                    {rightBackCard.city || 'India'}
                  </p>
                </div>
              </div>

              {/* Floating Match Notification */}
              <div className="absolute -top-4 -right-3 sm:-right-8 z-30 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-[#FCE7F3] shadow-xl shadow-[#D94691]/15 animate-float-slow">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D94691] to-[#8B5CF6] text-white flex items-center justify-center">
                  <HeartIcon className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#292338]">It&apos;s a Match!</p>
                  <p className="text-[10px] text-[#292338]/60">Say hello in real time</p>
                </div>
              </div>

              {/* Main Foreground Profile Card */}
              <div className="relative z-20 mx-auto w-72 sm:w-80 h-[420px] rounded-3xl overflow-hidden bg-white border-2 border-white shadow-[0_24px_60px_-15px_rgba(41,35,56,0.28)]">
                <AvatarImage
                  src={activeHeroCard.avatarUrl}
                  name={activeHeroCard.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292338]/85 via-[#292338]/20 to-transparent" />

                <div className="absolute top-4 left-4">
                  <VerifiedBadge />
                </div>

                <div className="absolute bottom-20 left-5 right-5 text-white">
                  <h2 className="font-display text-2xl font-bold leading-tight">
                    {activeHeroCard.name}
                    {activeHeroCard.age ? `, ${activeHeroCard.age}` : ''}
                  </h2>
                  <p className="text-xs text-[#FCE7F3] mt-1 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    {activeHeroCard.city || 'Nearby'}
                  </p>
                </div>

                {/* Interactive Like & Pass Buttons */}
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    aria-label="Pass profile preview"
                    onClick={() => handleHeroSwipePreview('left')}
                    className="w-12 h-12 rounded-full bg-white/95 text-[#292338] flex items-center justify-center shadow-md hover:scale-110 hover:bg-[#EDE9FE] transition-all cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.4} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Like profile preview"
                    onClick={() => handleHeroSwipePreview('right')}
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D94691] to-[#8B5CF6] text-white flex items-center justify-center shadow-lg shadow-[#D94691]/40 hover:scale-110 transition-all cursor-pointer"
                  >
                    <HeartIcon className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03 — Statistics (Real Database Values) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 relative z-30">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {dbStats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`rounded-3xl bg-white border p-5 sm:p-6 text-center shadow-[0_14px_34px_-16px_rgba(41,35,56,0.16)] ${
                idx % 2 === 0 ? 'border-[#FCE7F3]' : 'border-[#EDE9FE]'
              }`}
            >
              <p className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-[#D94691] to-[#8B5CF6] bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#292338]/75 mt-1.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 04 — How It Works */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FCE7F3] text-[#D94691] text-[11px] font-bold uppercase tracking-wider mb-3">
            Simple &amp; Intentional
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#292338]">
            Your Journey to a Meaningful Connection
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {JOURNEY_STEPS.map((item, idx) => (
            <Link
              key={item.step}
              to={item.to}
              className={`group rounded-3xl p-7 border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                idx === 1
                  ? 'border-[#EDE9FE] hover:shadow-[#8B5CF6]/15'
                  : 'border-[#FCE7F3] hover:shadow-[#D94691]/15'
              }`}
            >
              <div className="flex items-center justify-between mb-5">
                <span className="font-display text-2xl font-bold bg-gradient-to-r from-[#D94691] to-[#8B5CF6] bg-clip-text text-transparent">
                  {item.step}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#EDE9FE] text-[#8B5CF6] text-[11px] font-semibold group-hover:bg-[#FCE7F3] group-hover:text-[#D94691] transition-colors">
                  {item.cta} &rarr;
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#292338]">{item.title}</h3>
              <p className="text-sm text-[#292338]/70 mt-2.5 leading-relaxed">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 05 — Featured Profiles */}
      <section className="bg-gradient-to-b from-[#FCE7F3]/40 via-[#EDE9FE]/30 to-white border-y border-[#FCE7F3] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#EDE9FE] text-[#8B5CF6] text-[11px] font-bold uppercase tracking-wider mb-3">
              Featured Community
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#292338]">
              Discover People Who Inspire You
            </h2>
          </div>

          {featuredProfiles.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#FCE7F3] p-10 text-center max-w-xl mx-auto shadow-xs">
              <p className="font-display text-lg font-bold text-[#292338]">
                {dataLoaded
                  ? 'Fresh profiles are waiting in Discover'
                  : 'Loading inspiring profiles from MongoDB...'}
              </p>
              <p className="text-sm text-[#292338]/65 mt-2">
                Sign in or create a free account to browse members and start matching.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProfiles.map((person) => {
                const isLiked = likedIds.includes(person._id);
                return (
                  <article
                    key={person._id}
                    className="group bg-white rounded-3xl border border-[#FCE7F3] overflow-hidden shadow-xs hover:shadow-xl hover:shadow-[#D94691]/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-60 overflow-hidden bg-[#FCE7F3]/40">
                        <AvatarImage
                          src={person.avatarUrl}
                          name={person.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        {person.avatarUrl && (
                          <div className="absolute top-3 left-3">
                            <VerifiedBadge compact />
                          </div>
                        )}
                      </div>

                      <div className="p-5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-lg font-bold text-[#292338] leading-snug">
                              {person.name}
                              {person.age ? `, ${person.age}` : ''}
                            </h3>
                            <p className="text-xs text-[#292338]/60 mt-0.5">
                              {person.city || 'Location private'}
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label={`Like ${person.name}`}
                            onClick={() => handleFeaturedLike(person)}
                            disabled={isLiked}
                            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                              isLiked
                                ? 'bg-[#D94691] text-white shadow-sm'
                                : 'bg-[#FCE7F3] text-[#D94691] hover:bg-[#D94691] hover:text-white'
                            }`}
                          >
                            <HeartIcon className="w-4.5 h-4.5" />
                          </button>
                        </div>

                        <p className="text-xs text-[#292338]/75 mt-3 line-clamp-2 leading-relaxed">
                          {person.bio || 'Open to meaningful conversations and shared adventures.'}
                        </p>

                        {(person.interests || []).length > 0 && (
                          <div className="mt-3.5 flex flex-wrap gap-1.5">
                            {person.interests.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-0.5 rounded-full bg-[#EDE9FE]/70 text-[#292338]/80 text-[10px] font-medium"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              to="/discover"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-[#EDE9FE] text-[#292338] text-sm font-semibold hover:border-[#D94691]/50 hover:bg-[#FCE7F3]/50 transition-all shadow-xs"
            >
              Explore All Profiles &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Section 06 — Why Choose MERNApp? */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#EDE9FE] text-[#8B5CF6] text-[11px] font-bold uppercase tracking-wider mb-3">
            Designed For Connection
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#292338]">
            Why Choose MERNApp?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE.map((item) => (
            <div
              key={item.title}
              className={`rounded-3xl border p-6 ${item.tone} hover:-translate-y-1 hover:shadow-lg transition-all duration-300`}
            >
              <div
                className={`w-11 h-11 rounded-2xl ${item.iconBg} flex items-center justify-center shadow-2xs mb-4`}
              >
                <FeatureGlyph name={item.icon} />
              </div>
              <h3 className="font-display text-lg font-bold text-[#292338]">{item.title}</h3>
              <p className="text-sm text-[#292338]/75 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 07 — Success Stories (Rendered strictly when genuine user-submitted stories exist) */}
      {genuineStories.length > 0 && (
        <section className="bg-[#FCE7F3]/30 border-y border-[#FCE7F3] py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#292338]">
                Stories That Make Us Believe in Love
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {genuineStories.map((story) => (
                <article
                  key={story.id}
                  className="bg-white rounded-3xl border border-[#FCE7F3] p-6 shadow-xs"
                >
                  <AvatarImage src={story.photo} name={story.names} className="w-full h-44 object-cover rounded-2xl" />
                  <h3 className="font-display text-lg font-bold mt-4">{story.names}</h3>
                  <p className="text-sm text-[#292338]/75 mt-2">{story.story}</p>
                  <p className="text-xs text-[#D94691] font-semibold mt-3">{story.review}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 08 — Membership Plans */}
      <section className="bg-gradient-to-b from-white via-[#EDE9FE]/35 to-[#FCE7F3]/35 border-t border-[#FCE7F3] py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#FCE7F3] text-[#D94691] text-[11px] font-bold uppercase tracking-wider mb-3">
              Transparent Membership
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#292338]">
              Membership Plans
            </h2>
            <p className="text-sm text-[#292338]/70 mt-2">
              Start free anytime or unlock Plus &amp; Gold perks verified directly by our server.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* Free Card */}
            <article className="bg-white border border-[#EDE9FE] rounded-3xl p-7 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-[#292338]">Free</h3>
                <p className="text-3xl font-extrabold text-[#292338] mt-3">
                  ₹0 <span className="text-xs font-normal text-[#292338]/60">/ forever</span>
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-[#292338]/75">
                  <li>• Standard Swipe Deck</li>
                  <li>• Profile &amp; Cloudinary Avatar</li>
                  <li>• Real-Time Socket.io Chat</li>
                </ul>
              </div>
              <Link
                to="/discover"
                className="mt-7 block text-center py-3 rounded-full border border-[#EDE9FE] text-sm font-semibold text-[#292338] hover:bg-[#EDE9FE]/50 transition"
              >
                Continue Free
              </Link>
            </article>

            {/* Plus & Gold Cards from /api/payments/plans */}
            {plans.map((plan) => {
              const isGold = plan.id === 'gold';
              const isCurrent =
                currentProfile?.isPremium && currentProfile?.plan === plan.id;

              return (
                <div
                  key={plan.id}
                  className={
                    isGold
                      ? 'rounded-3xl p-[2px] bg-gradient-to-br from-[#D94691] via-[#8B5CF6] to-[#D94691] shadow-xl shadow-[#D94691]/15'
                      : 'flex'
                  }
                >
                  <article
                    className={`w-full rounded-[22px] p-7 flex flex-col justify-between relative bg-white ${
                      isGold ? '' : 'border border-[#FCE7F3] shadow-xs'
                    }`}
                  >
                    {isGold && (
                      <span className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#D94691] to-[#8B5CF6] text-white text-[10px] font-bold tracking-wider uppercase shadow-sm">
                        Gold Highlight
                      </span>
                    )}

                    <div>
                      <h3 className="font-display text-xl font-bold text-[#292338]">
                        {plan.name}
                      </h3>
                      <p className="text-3xl font-extrabold text-[#292338] mt-3">
                        ₹{plan.priceInINR}
                        <span className="text-xs font-normal text-[#292338]/60">
                          {' '}
                          / 30 days
                        </span>
                      </p>
                      <ul className="mt-6 space-y-2.5 text-sm text-[#292338]/75">
                        {(plan.perks || []).map((perk) => (
                          <li key={perk}>• {perk}</li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      disabled={isCurrent || processingPlan === plan.id}
                      onClick={() => handlePlanCheckout(plan.id)}
                      className={`mt-7 w-full py-3 rounded-full text-sm font-semibold transition cursor-pointer disabled:opacity-60 ${
                        isGold
                          ? 'bg-gradient-to-r from-[#D94691] to-[#8B5CF6] text-white shadow-md shadow-[#D94691]/25 hover:opacity-95'
                          : 'bg-[#EDE9FE] text-[#292338] hover:bg-[#FCE7F3]'
                      }`}
                    >
                      {isCurrent
                        ? 'Current Active Plan'
                        : processingPlan === plan.id
                        ? 'Processing...'
                        : `Choose ${plan.name}`}
                    </button>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 09 — Final CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#D94691] to-[#8B5CF6] p-10 sm:p-14 text-center text-white shadow-2xl shadow-[#D94691]/25">
          <div className="pointer-events-none absolute -top-14 -left-14 w-48 h-48 rounded-full bg-white/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-14 -right-14 w-56 h-56 rounded-full bg-[#FCE7F3]/20 blur-2xl" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
              Your Next Beautiful Chapter Starts Here.
            </h2>
            <p className="text-sm sm:text-base text-white/90 mt-3">
              Join MERNApp and discover meaningful connections.
            </p>
            <div className="mt-8">
              <Link
                to="/discover"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-[#292338] text-sm font-semibold shadow-lg hover:bg-[#FCE7F3] hover:-translate-y-0.5 transition-all"
              >
                Find Your Match ❤️
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
