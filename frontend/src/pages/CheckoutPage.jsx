import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { createBooking } from "../services/bookingService";
import { processPayment } from "../services/paymentService";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { checkout, showToast, setCheckout } = useApp();
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!checkout) {
      navigate("/movies");
    }
  }, [checkout, navigate]);

  if (!checkout) return null;

  const handlePayment = async () => {
    setProcessing(true);
    try {
      const payment = await processPayment({
        showId: checkout.showId,
        seatCodes: checkout.selectedSeats,
      });

      const booking = await createBooking({
        showId: checkout.showId,
        seatCodes: checkout.selectedSeats,
        paymentMethod: payment.provider,
        paymentReference: payment.paymentReference || payment.clientSecret,
      });

      setCheckout(null);
      showToast("Booking confirmed successfully");
      navigate("/booking-success", { state: { booking } });
    } catch (err) {
      showToast(err.response?.data?.message || err.message, "error");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-400">Checkout</p>
        <h1 className="mt-2 text-3xl font-bold text-white">{checkout.showData.movie.title}</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
            <h2 className="text-lg font-semibold text-white">Order Details</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <p>Theater: {checkout.showData.theater.name}</p>
              <p>Show Time: {new Date(checkout.showData.showTime).toLocaleString()}</p>
              <p>Seats: {checkout.selectedSeats.join(", ")}</p>
              <p>Total Amount: Rs. {checkout.totalPrice}</p>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
            <h2 className="text-lg font-semibold text-white">Payment Method</h2>
            <div className="mt-4 rounded-2xl border border-brand-400/30 bg-brand-500/10 p-4 text-sm text-slate-200">
              Mock payment gateway is enabled by default. Switch `PAYMENT_PROVIDER=stripe` in the backend for Stripe
              Payment Intents.
            </div>
            <button
              onClick={handlePayment}
              disabled={processing}
              className="mt-6 w-full rounded-full bg-brand-500 px-5 py-3 font-semibold text-white disabled:opacity-70"
            >
              {processing ? "Processing payment..." : "Pay & Confirm Booking"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CheckoutPage;
