function Input({ type = "text", classNameExtra = "", ...rest }) {
  return (
    <input
      type={type}
      className={`w-full px-5 py-3 text-sm text-slate-800 bg-white border-2 border-slate-200 rounded-full outline-none placeholder:text-slate-400 transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 disabled:bg-slate-100 disabled:cursor-not-allowed ${classNameExtra}`}
      {...rest}
    />
  );
}
export default Input;
