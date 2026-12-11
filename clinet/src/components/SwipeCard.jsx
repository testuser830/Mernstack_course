import { motion, useMotionValue, useTransform } from 'framer-motion';

function SwipeCard({ user, onSwipe }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const likeOpacity = useTransform(x, [40, 120], [0, 1]);
  const nopeOpacity = useTransform(x, [-120, -40], [1, 0]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x > 120) onSwipe(user._id, 'right');
    else if (info.offset.x < -120) onSwipe(user._id, 'left');
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      style={{ x, rotate }}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.03 }}
      className="absolute inset-0 bg-white rounded-2xl shadow-xl overflow-hidden cursor-grab active:cursor-grabbing select-none border border-gray-200"
    >
      {user.avatarUrl ? (
        <img
          src={user.avatarUrl}
          alt={user.name}
          className="w-full h-full object-cover pointer-events-none"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-800 flex items-center justify-center">
          <span className="text-7xl font-bold text-white/90">
            {(user.name || 'U').charAt(0).toUpperCase()}
          </span>
        </div>
      )}

      <motion.span
        style={{ opacity: likeOpacity }}
        className="absolute top-6 left-6 px-4 py-1 border-4 border-green-500 text-green-500 font-extrabold text-2xl rounded-lg -rotate-12 bg-white/80"
      >
        LIKE
      </motion.span>

      <motion.span
        style={{ opacity: nopeOpacity }}
        className="absolute top-6 right-6 px-4 py-1 border-4 border-red-500 text-red-500 font-extrabold text-2xl rounded-lg rotate-12 bg-white/80"
      >
        PASS
      </motion.span>

      <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
        <h2 className="text-2xl font-bold">
          {user.name}
          {user.age ? `, ${user.age}` : ''}
        </h2>
        {user.bio && <p className="text-sm text-gray-200 mt-1 line-clamp-2">{user.bio}</p>}
        <div className="flex flex-wrap gap-1.5 mt-2.5">
          {(user.interests || []).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 text-xs font-medium bg-purple-600/85 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default SwipeCard;
