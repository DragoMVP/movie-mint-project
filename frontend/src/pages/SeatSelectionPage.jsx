import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import SeatLegend from "../components/booking/SeatLegend";
import SeatGrid from "../components/booking/SeatGrid";
import Loader from "../components/common/Loader";
import { fetchShowSeats, lockSeats } from "../services/showService";
import { useApp } from "../context/AppContext";

const SeatSelectionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setCheckout, showToast } = useApp();
  const [showData, setShowData] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchShowSeats(id)
      .then((data) => {
        setShowData(data);
        setSelectedSeats(data.seats.filter((seat) => seat.status === "selected").map((seat) => seat.code));
      })
      .catch((err) => showToast(err.response?.data?.message || err.message, "error"))
      .finally(() => setLoading(false));
  }, [id]);

  const totalPrice = useMemo(() => {
    if (!showData) return 0;
    return showData.seats
      .filter((seat) => selectedSeats.includes(seat.code))
      .reduce((sum, seat) => sum + seat.price, 0);
  }, [showData, selectedSeats]);

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat.code) ? prev.filter((code) => code !== seat.code) : [...prev, seat.code]
    );
  };

  const handleContinue = async () => {
    if (!selectedSeats.length) {
      showToast("Select at least one seat to continue", "error");
      return;
    }

    setSubmitting(true);
    try {
      const lockResponse = await lockSeats(id, selectedSeats);
      setCheckout({
        showId: id,
        showData,
        selectedSeats,
        totalPrice,
        lockedUntil: lockResponse.lockedUntil,
      });
      showToast("Seats locked successfully");
      navigate("/checkout");
    } catch (err) {
      showToast(err.response?.data?.message || err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader label="Loading seats..." />;
  if (!showData) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-400">Seat Selection</p>
            <h1 className="mt-2 text-3xl font-bold text-white">{showData.movie.title}</h1>
            <p className="mt-2 text-slate-400">
              {showData.theater.name} | {showData.screenName} | {new Date(showData.showTime).toLocaleString()}
            </p>
          </div>
          <SeatLegend />
          <SeatGrid seats={showData.seats} selectedSeats={selectedSeats} onToggleSeat={toggleSeat} />
        </div>

        <aside className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6">
          <h2 className="text-xl font-semibold text-white">Booking Summary</h2>
          <div className="mt-6 space-y-4 text-sm text-slate-300">
            <div className="flex items-center justify-between">
              <span>Selected seats</span>
              <span>{selectedSeats.length ? selectedSeats.join(", ") : "None"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Tickets</span>
              <span>{selectedSeats.length}</span>
            </div>
            <div className="flex items-center justify-between text-base font-semibold text-white">
              <span>Total</span>
              <span>Rs. {totalPrice}</span>
            </div>
          </div>
          <button
            onClick={handleContinue}
            disabled={submitting}
            className="mt-8 w-full rounded-full bg-brand-500 px-5 py-3 font-semibold text-white disabled:opacity-70"
          >
            {submitting ? "Locking seats..." : "Continue to Checkout"}
          </button>
        </aside>
      </div>
    </section>
  );
};

export default SeatSelectionPage;
