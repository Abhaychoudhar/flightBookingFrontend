function HomePage({ stats, onSearchFlights, onAccount }) {
  return (
    <main className="page-stack">
      <section className="feature-grid">
        <article className="feature-panel feature-panel-primary">
          <p className="eyebrow">About the platform</p>
          <h2>One customer journey across independent flight and booking services.</h2>
          <p>
            Search routes, reserve seats, lock a booking itinerary for a fixed window, and finish with a demo payment
            experience that can later be replaced by a real payment gateway.
          </p>
          <div className="hero-actions">
            <button type="button" className="primary-button" onClick={onSearchFlights}>
              Search flights
            </button>
            <button type="button" className="secondary-button" onClick={onAccount}>
              Create account
            </button>
          </div>
        </article>

        <article className="feature-panel">
          <p className="eyebrow">Formalities</p>
          <ul className="clean-list">
            <li>Live flight filters for date, route, travellers, price range, and sort order.</li>
            <li>Seat reservation guardrails so users cannot overbook available inventory.</li>
            <li>Timed itinerary page that clearly shows remaining payment time.</li>
            <li>Demo payment screen designed for later payment-gateway replacement.</li>
          </ul>
        </article>
      </section>

      <section className="stats-row">
        {stats.map((item) => (
          <article className="stat-panel" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </article>
        ))}
      </section>

      <section className="info-grid">
        <article className="content-panel">
          <p className="eyebrow">Core features</p>
          <h3>Built for clarity across the full booking journey.</h3>
          <ul className="clean-list">
            <li>Marketing-style homepage for product overview and discovery.</li>
            <li>Dedicated flight search page with valid filter combinations.</li>
            <li>Booking-to-itinerary transition without losing selected booking context.</li>
            <li>Edge-case handling for login state, seat limits, no-result searches, and expired itineraries.</li>
          </ul>
        </article>

        <article className="content-panel">
          <p className="eyebrow">Customer flow</p>
          <h3>Simple and formal.</h3>
          <ol className="clean-list ordered-list">
            <li>Open the homepage and move through the navbar.</li>
            <li>Search flights and reserve seats on the flights page.</li>
            <li>Land on the itinerary page with the countdown already running.</li>
            <li>Complete demo payment before the booking window closes.</li>
          </ol>
        </article>
      </section>
    </main>
  );
}

export default HomePage;
