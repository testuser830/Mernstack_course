function Input({ label, type = 'text', value, onChange, placeholder, error }) {
  return (
    <div className="mb-4 text-left">
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-3.5 py-2.5 border rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 transition ${
          error
            ? 'border-red-400 focus:ring-red-400'
            : 'border-gray-300 focus:ring-purple-500 focus:border-purple-500'
        }`}
      />
      {error && <p className="text-xs text-red-600 mt-1 font-medium">{error}</p>}
    </div>
  );
}

export default Input;
