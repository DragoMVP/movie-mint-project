const items = [
  { label: "Available", className: "bg-slate-700" },
  { label: "Selected", className: "bg-brand-500" },
  { label: "Booked", className: "bg-rose-500" },
  { label: "Locked", className: "bg-amber-500" },
];

const SeatLegend = () => (
  <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
    {items.map((item) => (
      <div key={item.label} className="flex items-center gap-2 text-sm text-slate-300">
        <span className={`h-4 w-4 rounded ${item.className}`} />
        {item.label}
      </div>
    ))}
  </div>
);

export default SeatLegend;
