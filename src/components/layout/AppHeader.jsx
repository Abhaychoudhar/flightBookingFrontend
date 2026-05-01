import { ROUTES } from "../../constants/app";
import { navigate, titleCase } from "../../utils/navigation";

function AppHeader({ route, session, onLogout }) {
  return (
    <header className="topbar">
      <a href="#/home" className="brandmark">
        <span className="brandmark-badge">FB</span>
        <span>
          <strong>FlightBridge</strong>
          <small>Microservice Booking Portal</small>
        </span>
      </a>

      <nav className="navbar">
        {ROUTES.map((item) => (
          <button
            key={item}
            type="button"
            className={route === item ? "nav-link nav-link-active" : "nav-link"}
            onClick={() => navigate(item)}
          >
            {titleCase(item)}
          </button>
        ))}
      </nav>

      <div className="session-pill">
        {session ? (
          <>
            <span>{session.email}</span>
            <button type="button" className="inline-link" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <button type="button" className="inline-link" onClick={() => navigate("account")}>
            Login
          </button>
        )}
      </div>
    </header>
  );
}

export default AppHeader;
