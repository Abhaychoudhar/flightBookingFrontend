import MetaItem from "../shared/MetaItem";
import { formatCurrency, formatDateTime } from "../../utils/formatters";

function ItineraryPage({
  booking,
  bookingsRefresh,
  meta,
  onPay,
  onPaymentChange,
  onRefresh,
  onSearchFlights,
  paymentBusy,
  paymentForm,
  session
}) {
  if (!session) {
    return (
      <main className="page-stack">
        <section className="content-panel">
          <p className="empty-box">Log in first to view or complete an itinerary.</p>
        </section>
      </main>
    );
  }

  if (!booking) {
    return (
      <main className="page-stack">
        <section className="content-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Itinerary</p>
              <h2>No active itinerary selected.</h2>
            </div>
            <button type="button" className="secondary-button" onClick={onSearchFlights}>
              Search flights
            </button>
          </div>
          <p className="empty-box">Reserve seats from the flights page and the itinerary will appear here.</p>
        </section>
      </main>
    );
  }

  const paymentLocked = booking.status === "booked" || booking.status === "cancelled" || meta.expired;

  return (
    <main className="page-stack">
      <section className="feature-grid">
        <article className="feature-panel feature-panel-primary">
          <p className="eyebrow">Current itinerary</p>
          <h2>Booking #{booking.id}</h2>
          <div className="itinerary-summary">
            <MetaItem label="Flight ID" value={booking.flightId} />
            <MetaItem label="User ID" value={booking.userId} />
            <MetaItem label="Seats" value={booking.noOfSeats} />
            <MetaItem label="Total cost" value={formatCurrency(booking.totalCost)} />
            <MetaItem label="Status" value={booking.status} />
            <MetaItem label="Created" value={formatDateTime(booking.createdAt)} />
          </div>
        </article>

        <article className="feature-panel">
          <p className="eyebrow">Payment window</p>
          <h2>{booking.status === "booked" ? "Confirmed" : booking.status === "cancelled" || meta.expired ? "Expired" : meta.label}</h2>
          <p>
            {booking.status === "booked"
              ? "Your booking is confirmed and payment has already been completed."
              : booking.status === "cancelled" || meta.expired
                ? "This itinerary can no longer be paid. Create a fresh booking from the flights page."
                : "Finish demo payment before the countdown ends to keep this itinerary active."}
          </p>
          <div className="hero-actions">
            <button type="button" className="secondary-button" onClick={onRefresh}>
              {bookingsRefresh ? "Refreshing..." : "Refresh itinerary"}
            </button>
            <button type="button" className="primary-button" onClick={onSearchFlights}>
              Search another flight
            </button>
          </div>
        </article>
      </section>

      <section className="content-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Demo payment</p>
            <h2>Gateway placeholder with real booking confirmation.</h2>
          </div>
        </div>

        <form className="search-grid" onSubmit={onPay}>
          <label>
            <span>Traveller name</span>
            <input
              value={paymentForm.travelerName}
              onChange={(event) => onPaymentChange((current) => ({ ...current, travelerName: event.target.value }))}
              disabled={paymentLocked}
            />
          </label>

          <label>
            <span>Demo card number</span>
            <input
              inputMode="numeric"
              maxLength="19"
              placeholder="1111222233334444"
              value={paymentForm.cardNumber}
              onChange={(event) => onPaymentChange((current) => ({ ...current, cardNumber: event.target.value }))}
              disabled={paymentLocked}
            />
          </label>

          <label>
            <span>Expiry</span>
            <input
              placeholder="MM/YY"
              value={paymentForm.expiry}
              onChange={(event) => onPaymentChange((current) => ({ ...current, expiry: event.target.value }))}
              disabled={paymentLocked}
            />
          </label>

          <label>
            <span>CVV</span>
            <input
              inputMode="numeric"
              maxLength="3"
              value={paymentForm.cvv}
              onChange={(event) => onPaymentChange((current) => ({ ...current, cvv: event.target.value }))}
              disabled={paymentLocked}
            />
          </label>

          <label>
            <span>Amount due</span>
            <input value={formatCurrency(booking.totalCost)} disabled />
          </label>

          <button type="submit" className="primary-button" disabled={paymentBusy || paymentLocked}>
            {paymentBusy ? "Processing demo payment..." : booking.status === "booked" ? "Already paid" : "Pay now"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default ItineraryPage;
