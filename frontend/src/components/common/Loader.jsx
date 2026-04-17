const Loader = ({ label = "Loading..." }) => (
  <div className="flex min-h-[240px] items-center justify-center">
    <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-slate-300">
      {label}
    </div>
  </div>
);

export default Loader;
