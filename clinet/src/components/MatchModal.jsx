import { Link } from 'react-router-dom';

function MatchModal({ matchedUser, onClose }) {
  if (!matchedUser) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full p-7 text-center shadow-2xl border border-purple-100">
        <div className="w-16 h-16 rounded-full bg-purple-100 text-purple-700 font-extrabold text-2xl mx-auto flex items-center justify-center overflow-hidden border-2 border-purple-500">
          {matchedUser.avatarUrl ? (
            <img
              src={matchedUser.avatarUrl}
              alt={matchedUser.name}
              className="w-full h-full object-cover"
            />
          ) : (
            matchedUser.name?.[0]?.toUpperCase() || 'M'
          )}
        </div>

        <h2 className="text-2xl font-extrabold text-purple-700 mt-4">
          It&apos;s a Match!
        </h2>
        <p className="text-gray-600 text-sm mt-2">
          You and <span className="font-semibold text-gray-900">{matchedUser.name}</span>{' '}
          liked each other!
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <Link
            to="/matches"
            onClick={onClose}
            className="w-full py-2.5 bg-purple-700 text-white rounded-xl font-semibold hover:bg-purple-800 transition text-sm"
          >
            View Matches
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition text-sm cursor-pointer"
          >
            Keep Swiping
          </button>
        </div>
      </div>
    </div>
  );
}

export default MatchModal;
