import MetaItem from "../shared/MetaItem";
import { formatCurrency, formatDateTime, getDurationLabel } from "../../utils/formatters";

function FlightCard({ busy, flight, onReserve }) {
  const seatsLeft = Number(flight.totalSeats || 0);
  const disabled = seatsLeft < 1 || busy.booking === String(flight.id);

  return (
    <article className="flight-result">
      <div className="flight-topline">
        <div>
          <p className="flight-code">{flight.flightNumber}</p>
          <h3>
            {flight.departureAirportId} to {flight.arrivalAirportId}
          </h3>
        </div>
        <strong>{formatCurrency(flight.price)}</strong>
      </div>

      <div className="meta-grid">
        <MetaItem label="Departure" value={formatDateTime(flight.departureTime)} />
        <MetaItem label="Arrival" value={formatDateTime(flight.arrivalTime)} />
        <MetaItem label="Duration" value={getDurationLabel(flight.departureTime, flight.arrivalTime)} />
        <MetaItem label="Seats left" value={seatsLeft} />
        <MetaItem label="From" value={flight.departureAirportDetail?.name || flight.departureAirportId} />
        <MetaItem label="To" value={flight.arrivalAirportDetail?.name || flight.arrivalAirportId} />
      </div>

      <div className="reserve-row">
        <button type="button" className="primary-button" disabled={disabled} onClick={() => onReserve(flight)}>
          {busy.booking === String(flight.id) ? "Opening seat map..." : seatsLeft < 1 ? "Sold out" : "Choose seats"}
        </button>
      </div>
    </article>
  );
}

export default FlightCard;
