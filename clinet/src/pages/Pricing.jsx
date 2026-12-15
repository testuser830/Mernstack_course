import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

function Pricing() {
  const hasToken = Boolean(localStorage.getItem('token'));
  const [plans, setPlans] = useState([]);
  const [profile, setProfile] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');
  const [perkResult, setPerkResult] = useState('');
  const [error, setError] = useState(null);
  const [processingId, setProcessingId] = useState('');

  useEffect(() => {
    let active = true;

    api
      .get('/payments/plans')
      .then(({ data }) => {
        if (active) setPlans(data.plans || []);
      })
      .catch(() => {});

    if (hasToken) {
      api
        .get('/users/profile')
        .then(({ data }) => {
          if (active) setProfile(data.user || null);
        })
        .catch(() => {});
    }

    return () => {
      active = false;
    };
  }, [hasToken]);

  const handleUpgrade = async (planId) => {
    if (!hasToken) {
      setError('Please login first to purchase a premium plan.');
      return;
    }

    try {
      setProcessingId(planId);
      setError(null);
      setStatusMsg('');

      const checkout = await api.post('/payments/create-checkout', { planId });
      if (checkout.data.mode === 'stripe' && checkout.data.checkoutUrl) {
        window.location.assign(checkout.data.checkoutUrl);
        return;
      }

      const confirmed = await api.post('/payments/confirm', {
        planId,
        sessionId: checkout.data.sessionId,
      });
      setProfile(confirmed.data.user);
      setStatusMsg(confirmed.data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed.');
    } finally {
      setProcessingId('');
    }
  };

  const handleCheckPerks = async () => {
    try {
      setError(null);
      const { data } = await api.get('/payments/premium-perks');
      setPerkResult(data.message);
    } catch (err) {
      setPerkResult('');
      setError(err.response?.data?.message || 'Premium plan required.');
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900">
          Upgrade to <span className="text-purple-700">MERNApp Premium</span>
        </h1>
        <p className="text-sm text-gray-600 mt-2">
          Unlock Profile Boost, Unlimited Rewinds, and Priority Match visibility with
          server-verified plans.
        </p>

        {profile?.isPremium && (
          <div className="inline-flex items-center gap-2 mt-4 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-extrabold">
            PRO PREMIUM ACTIVE ({String(profile.plan || 'gold').toUpperCase()})
          </div>
        )}
      </div>

      {statusMsg && (
        <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-sm text-green-800 font-medium text-center">
          {statusMsg}
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 text-center">
          {error}{' '}
          {!hasToken && (
            <Link to="/login" className="underline font-semibold ml-1">
              Login now
            </Link>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <article className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Free</h2>
            <p className="text-3xl font-extrabold text-gray-900 mt-2">₹0</p>
            <p className="text-xs text-gray-500 mt-1">Forever free basics</p>
            <ul className="mt-5 space-y-2 text-sm text-gray-600">
              <li>• Standard Swipe Deck</li>
              <li>• Profile &amp; Cloudinary Avatar</li>
              <li>• Real-Time Socket.io Chat</li>
            </ul>
          </div>
          <Link
            to="/discover"
            className="mt-6 block text-center py-2.5 rounded-xl border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
          >
            Continue Free
          </Link>
        </article>

        {plans.map((p) => {
          const isCurrent = profile?.isPremium && profile?.plan === p.id;
          const isPopular = p.id === 'gold';
          return (
            <article
              key={p.id}
              className={`rounded-2xl p-6 flex flex-col justify-between relative ${
                isPopular
                  ? 'bg-purple-700 text-white shadow-xl border-2 border-purple-500'
                  : 'bg-white border border-gray-200 shadow-xs'
              }`}
            >
              {isPopular && (
                <span className="absolute -top-3 right-5 px-3 py-0.5 rounded-full bg-amber-400 text-amber-950 text-[11px] font-extrabold">
                  MOST POPULAR
                </span>
              )}

              <div>
                <h2 className={`text-lg font-bold ${isPopular ? 'text-white' : 'text-gray-900'}`}>
                  {p.name}
                </h2>
                <p className={`text-3xl font-extrabold mt-2 ${isPopular ? 'text-white' : 'text-purple-700'}`}>
                  ₹{p.priceInINR}
                  <span className={`text-xs font-normal ${isPopular ? 'text-purple-200' : 'text-gray-500'}`}>
                    {' '}
                    / 30 days
                  </span>
                </p>
                <ul className={`mt-5 space-y-2 text-sm ${isPopular ? 'text-purple-100' : 'text-gray-600'}`}>
                  {p.perks.map((perk) => (
                    <li key={perk}>• {perk}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={isCurrent || processingId === p.id}
                onClick={() => handleUpgrade(p.id)}
                className={`mt-6 w-full py-2.5 rounded-xl text-sm font-bold transition cursor-pointer disabled:opacity-60 ${
                  isPopular
                    ? 'bg-white text-purple-800 hover:bg-purple-50'
                    : 'bg-purple-700 text-white hover:bg-purple-800'
                }`}
              >
                {isCurrent
                  ? 'Current Active Plan'
                  : processingId === p.id
                  ? 'Processing...'
                  : `Buy ${p.name}`}
              </button>
            </article>
          );
        })}
      </div>

      {hasToken && (
        <section className="mt-10 bg-white border border-gray-200 rounded-2xl p-6 text-center shadow-xs">
          <h3 className="font-bold text-gray-900">Verify Server Feature Gate</h3>
          <p className="text-xs text-gray-500 mt-1">
            Calls <code className="text-purple-700">GET /api/payments/premium-perks</code>{' '}
            protected by Express <code>premiumOnly</code> middleware.
          </p>
          <button
            type="button"
            onClick={handleCheckPerks}
            className="mt-4 px-5 py-2 rounded-lg bg-gray-900 text-white text-xs font-semibold hover:bg-gray-800 cursor-pointer"
          >
            Test Premium Endpoint
          </button>
          {perkResult && (
            <p className="mt-3 text-sm font-semibold text-green-700">{perkResult}</p>
          )}
        </section>
      )}
    </main>
  );
}

export default Pricing;
