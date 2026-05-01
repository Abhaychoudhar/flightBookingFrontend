import FlightCard from "./FlightCard";

function FlightResults({ busy, results, session, onGoAccount, onReserve }) {
  return (
    <section className="content-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Results</p>
          <h2>{results.length} flights available</h2>
        </div>
        {!session ? (
          <button type="button" className="secondary-button" onClick={onGoAccount}>
            Login to book
          </button>
        ) : (
          <div className="session-copy">Logged in as user {session.userId}</div>
        )}
      </div>

      <div className="results-grid">
        {results.length ? (
          results.map((flight) => (
            <FlightCard
              key={flight.id}
              busy={busy}
              flight={flight}
              onReserve={onReserve}
            />
          ))
        ) : (
          <p className="empty-box">No flights matched your current search. Try a different date, route, or price band.</p>
        )}
      </div>
    </section>
  );
}

export default FlightResults;
