import { formatCurrency, formatDateTime } from "../../utils/formatters";

function SeatMapPage({
  flight,
  seatMapBusy,
  seatMapSelection,
  seats,
  session,
  onBackToFlights,
  onBookSeats,
  onRefreshSeats,
  onToggleSeat
}) {
  if (!flight) {
    return (
      <main className="page-stack">
        <section className="content-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Seat selection</p>
              <h2>No flight selected.</h2>
            </div>
            <button type="button" className="secondary-button" onClick={onBackToFlights}>
              Back to flights
            </button>
          </div>
          <p className="empty-box">Choose a flight first and then open its seat map.</p>
        </section>
      </main>
    );
  }

  const selectedSeatCount = seatMapSelection.length;
  const totalAmount = Number(flight.price || 0) * selectedSeatCount;
  const isLoadingSeats = seatMapBusy && !seats.length;

  return (
    <main className="page-stack">
      <section className="feature-grid">
        <article className="feature-panel feature-panel-primary">
          <p className="eyebrow">Seat plan</p>
          <h2>{flight.flightNumber}</h2>
          <div className="itinerary-summary">
            <div className="meta-card">
              <span>Route</span>
              <strong>
                {flight.departureAirportId} to {flight.arrivalAirportId}
              </strong>
            </div>
            <div className="meta-card">
              <span>Departure</span>
              <strong>{formatDateTime(flight.departureTime)}</strong>
            </div>
            <div className="meta-card">
              <span>Price per seat</span>
              <strong>{formatCurrency(flight.price)}</strong>
            </div>
          </div>
        </article>

        <article className="feature-panel">
          <p className="eyebrow">Selection</p>
          <h2>{selectedSeatCount ? `${selectedSeatCount} seat(s) selected` : "Choose your seats"}</h2>
          <p>
            {selectedSeatCount
              ? `Selected seat IDs: ${seatMapSelection.join(", ")}.`
              : "Available seats can be selected. Held and booked seats are shown but cannot be chosen."}
          </p>
          <div className="hero-actions">
            <button type="button" className="secondary-button" onClick={onRefreshSeats}>
              {seatMapBusy ? "Refreshing..." : "Refresh seats"}
            </button>
            <button type="button" className="primary-button" onClick={onBackToFlights}>
              Back to flights
            </button>
          </div>
        </article>
      </section>

      <section className="content-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Live seat map</p>
            <h2>Select seats for this flight.</h2>
          </div>
          <div className="session-copy">
            {session ? `Booking as user ${session.userId}` : "Log in before you confirm a seat selection."}
          </div>
        </div>

        <div className="seat-legend">
          <span className="seat-chip seat-chip-available">Available</span>
          <span className="seat-chip seat-chip-selected">Selected</span>
          <span className="seat-chip seat-chip-held">Held</span>
          <span className="seat-chip seat-chip-booked">Booked</span>
        </div>

        <div className="seat-map-grid">
          {seats.length ? (
            seats.map((seat) => {
              const isSelected = seatMapSelection.includes(seat.id);
              const isAvailable = seat.status === "available";
              const className = [
                "seat-tile",
                `seat-tile-${seat.status}`,
                isSelected ? "seat-tile-selected" : ""
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <button
                  key={seat.id}
                  type="button"
                  className={className}
                  disabled={!isAvailable}
                  onClick={() => onToggleSeat(seat.id)}
                >
                  <strong>{seat.seatNumber}</strong>
                  <span>{seat.type.replaceAll("_", " ")}</span>
                </button>
              );
            })
          ) : (
            <p className="empty-box">
              {isLoadingSeats ? "Loading seats for this flight..." : "No seats were found for this flight yet."}
            </p>
          )}
        </div>

        <div className="seat-actions">
          <div className="meta-card">
            <span>Total due</span>
            <strong>{formatCurrency(totalAmount)}</strong>
          </div>
          <button
            type="button"
            className="primary-button"
            disabled={!selectedSeatCount || seatMapBusy}
            onClick={onBookSeats}
          >
            {seatMapBusy ? "Booking seats..." : "Create booking from selected seats"}
          </button>
        </div>
      </section>
    </main>
  );
}

export default SeatMapPage;
