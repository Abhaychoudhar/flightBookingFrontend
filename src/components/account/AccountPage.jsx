import MetaItem from "../shared/MetaItem";
import { formatCurrency, formatDateTime } from "../../utils/formatters";

function AccountPage({
  bookings,
  busy,
  loginForm,
  onLogin,
  onLoginChange,
  onOpenItinerary,
  onSignup,
  onSignupChange,
  session,
  signupForm
}) {
  return (
    <main className="page-stack">
      <section className="feature-grid">
        <article className="content-panel">
          <p className="eyebrow">Login</p>
          <h2>Access booking actions.</h2>
          <form className="stack-grid" onSubmit={onLogin}>
            <label>
              <span>Email</span>
              <input
                type="email"
                value={loginForm.email}
                onChange={(event) => onLoginChange((current) => ({ ...current, email: event.target.value }))}
                required
              />
            </label>
            <label>
              <span>Password</span>
              <input
                type="password"
                value={loginForm.password}
                onChange={(event) => onLoginChange((current) => ({ ...current, password: event.target.value }))}
                required
              />
            </label>
            <button type="submit" className="primary-button" disabled={busy.login}>
              {busy.login ? "Logging in..." : "Login"}
            </button>
          </form>
        </article>

        <article className="content-panel">
          <p className="eyebrow">Signup</p>
          <h2>Create a fresh account.</h2>
          <form className="stack-grid" onSubmit={onSignup}>
            <label>
              <span>Email</span>
              <input
                type="email"
                value={signupForm.email}
                onChange={(event) => onSignupChange((current) => ({ ...current, email: event.target.value }))}
                required
              />
            </label>
            <label>
              <span>Password</span>
              <input
                type="password"
                value={signupForm.password}
                onChange={(event) => onSignupChange((current) => ({ ...current, password: event.target.value }))}
                required
              />
            </label>
            <button type="submit" className="secondary-button" disabled={busy.signup}>
              {busy.signup ? "Creating..." : "Signup"}
            </button>
          </form>
        </article>
      </section>

      <section className="content-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">My bookings</p>
            <h2>{session ? `Bookings for user ${session.userId}` : "Log in to see your bookings."}</h2>
          </div>
        </div>

        {session ? (
          bookings.length ? (
            <div className="results-grid">
              {bookings.map((booking) => (
                <article className="flight-result" key={booking.id}>
                  <div className="flight-topline">
                    <div>
                      <p className="flight-code">Booking #{booking.id}</p>
                      <h3>{booking.status}</h3>
                    </div>
                    <strong>{formatCurrency(booking.totalCost)}</strong>
                  </div>
                  <div className="meta-grid">
                    <MetaItem label="Flight ID" value={booking.flightId} />
                    <MetaItem label="Seats" value={booking.noOfSeats} />
                    <MetaItem label="Created" value={formatDateTime(booking.createdAt)} />
                  </div>
                  <button type="button" className="primary-button" onClick={() => onOpenItinerary(booking.id)}>
                    Open itinerary
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-box">No bookings found for the current user yet.</p>
          )
        ) : (
          <p className="empty-box">Once you log in, your booking list will appear here.</p>
        )}
      </section>
    </main>
  );
}

export default AccountPage;
