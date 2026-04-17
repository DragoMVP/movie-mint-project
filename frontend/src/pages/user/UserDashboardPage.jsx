import { useFetch } from "../../hooks/useFetch";
import { fetchUserBookings } from "../../services/bookingService";
import Loader from "../../components/common/Loader";

const UserDashboardPage = () => {
  const { data, loading } = useFetch(fetchUserBookings, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-400">User Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold text-white">Your booking history</h1>
      </div>
      {loading ? (
        <Loader label="Loading bookings..." />
      ) : (
        <div className="grid gap-4">
          {data.map((booking) => (
            <article key={booking._id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-white">{booking.movieId.title}</h2>
                  <p className="text-sm text-slate-400">
                    {booking.theaterId.name} | {new Date(booking.showId.showTime).toLocaleString()}
                  </p>
                </div>
                <div className="text-sm text-slate-300">
                  Seats: {booking.seats.map((seat) => seat.code).join(", ")}
                </div>
              </div>
            </article>
          ))}
          {!data.length && <p className="text-slate-400">No bookings found yet.</p>}
        </div>
      )}
    </section>
  );
};

export default UserDashboardPage;
