import { Link, useLocation } from "react-router-dom";

const BookingSuccessPage = () => {
  const { state } = useLocation();
  const booking = state?.booking;

  if (!booking) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-12 text-center text-slate-300">
        <p>No booking details found.</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Booking Success</p>
        <h1 className="mt-3 text-4xl font-black text-white">Your seats are confirmed</h1>
        <p className="mt-4 text-slate-200">
          {booking.movieId.title} at {booking.theaterId.name}
        </p>
        <p className="mt-2 text-slate-300">Seats: {booking.seats.map((seat) => seat.code).join(", ")}</p>
        <p className="mt-2 text-slate-300">Payment Ref: {booking.paymentReference}</p>
        <div className="mt-8 flex justify-center gap-4">
          <Link to="/dashboard" className="rounded-full bg-white px-5 py-3 font-semibold text-slate-950">
            View Dashboard
          </Link>
          <Link to="/movies" className="rounded-full border border-white/20 px-5 py-3 font-semibold text-white">
            Book More
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BookingSuccessPage;
