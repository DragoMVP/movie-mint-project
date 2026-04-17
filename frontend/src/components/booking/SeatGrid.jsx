const SeatGrid = ({ seats, selectedSeats, onToggleSeat }) => {
  const grouped = seats.reduce((acc, seat) => {
    acc[seat.row] = [...(acc[seat.row] || []), seat];
    return acc;
  }, {});

  return (
    <div className="space-y-3">
      {Object.entries(grouped).map(([row, rowSeats]) => (
        <div key={row} className="flex items-center gap-3">
          <span className="w-6 text-sm font-medium text-slate-400">{row}</span>
          <div className="grid flex-1 grid-cols-10 gap-2">
            {rowSeats.map((seat) => {
              const isSelected = selectedSeats.includes(seat.code);
              const disabled = seat.status === "booked" || seat.status === "locked";
              const seatClass =
                seat.status === "booked"
                  ? "bg-rose-500/80"
                  : seat.status === "locked"
                    ? "bg-amber-500/80"
                    : isSelected || seat.status === "selected"
                      ? "bg-brand-500 text-white"
                      : "bg-slate-700 hover:bg-slate-600";

              return (
                <button
                  key={seat.code}
                  type="button"
                  disabled={disabled}
                  onClick={() => onToggleSeat(seat)}
                  className={`h-10 rounded-lg text-xs font-semibold transition ${seatClass} ${disabled ? "cursor-not-allowed opacity-75" : ""}`}
                >
                  {seat.number}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div className="mx-auto mt-8 h-3 max-w-xl rounded-full bg-gradient-to-r from-slate-700 via-cyan-400 to-slate-700 opacity-80" />
      <p className="text-center text-sm text-slate-400">All eyes this way. Screen</p>
    </div>
  );
};

export default SeatGrid;
