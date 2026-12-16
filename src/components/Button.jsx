function Button({
  type = "button",
  children,
  classNameExtra = "",
  disabled = false,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`px-6 py-3 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/30 transition hover:scale-105 hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${classNameExtra}`}
      {...rest}
    >
      {children || "Submit"}
    </button>
  );
}

export default Button;
