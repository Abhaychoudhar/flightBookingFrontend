import { serviceConfig } from "../../api";

function PageHero({ busy, pageTitle }) {
  return (
    <section className="page-hero">
      <div>
        <p className="eyebrow">Full Website Flow</p>
        <h1>{pageTitle}</h1>
        <p className="hero-copy">
          Flights service: <code>{serviceConfig.flightsBaseUrl}</code> and bookings service:{" "}
          <code>{serviceConfig.bookingsBaseUrl}</code>.
        </p>
      </div>
      <div className="hero-card">
        <p className="hero-card-label">Live website status</p>
        <strong>{busy.bootstrap ? "Syncing services..." : "Ready for searches and bookings"}</strong>
        <p>
          The itinerary remains open for <strong>20 minutes</strong>, matching the current booking service flow.
        </p>
      </div>
    </section>
  );
}

export default PageHero;
