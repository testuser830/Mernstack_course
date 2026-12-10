function Button({ label, onClick, type = 'button', variant = 'primary', disabled = false }) {
  const styles =
    variant === 'primary'
      ? 'bg-purple-700 text-white hover:bg-purple-800'
      : 'border border-purple-700 text-purple-700 hover:bg-purple-50';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full py-2.5 px-4 rounded-lg font-semibold transition cursor-pointer disabled:opacity-50 ${styles}`}
    >
      {label}
    </button>
  );
}

export default Button;
