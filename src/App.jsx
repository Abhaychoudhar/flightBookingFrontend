import { useEffect, useMemo, useState } from "react";
import { api } from "./api";
import { initialAuthForm, initialDemoPayment, initialFilters } from "./constants/app";
import AccountPage from "./components/account/AccountPage";
import FlightsPage from "./components/flights/FlightsPage";
import HomePage from "./components/home/HomePage";
import AppHeader from "./components/layout/AppHeader";
import FeedbackBanner from "./components/layout/FeedbackBanner";
import PageHero from "./components/layout/PageHero";
import ItineraryPage from "./components/itinerary/ItineraryPage";
import SeatMapPage from "./components/seats/SeatMapPage";
import { parseJwtPayload } from "./utils/auth";
import { getBookingMeta } from "./utils/bookings";
import { routeOptions } from "./utils/flights";
import { getRouteFromHash, navigate } from "./utils/navigation";
import {
  loadStoredItineraryId,
  loadStoredSession,
  persistItineraryId,
  persistSession
} from "./utils/storage";

function App() {
  const [route, setRoute] = useState(getRouteFromHash());
  const [filters, setFilters] = useState(initialFilters);
  const [searchResults, setSearchResults] = useState([]);
  const [allFlights, setAllFlights] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [airports, setAirports] = useState([]);
  const [session, setSession] = useState(loadStoredSession);
  const [activeItineraryId, setActiveItineraryId] = useState(loadStoredItineraryId);
  const [selectedFlightId, setSelectedFlightId] = useState("");
  const [flightSeats, setFlightSeats] = useState([]);
  const [seatMapSelection, setSeatMapSelection] = useState([]);
  const [loginForm, setLoginForm] = useState(initialAuthForm);
  const [signupForm, setSignupForm] = useState(initialAuthForm);
  const [demoPayment, setDemoPayment] = useState(initialDemoPayment);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [busy, setBusy] = useState({
    bootstrap: true,
    search: false,
    login: false,
    signup: false,
    booking: "",
    seatMap: false,
    payment: false,
    bookingsRefresh: false
  });
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
      setError("");
    };

    window.addEventListener("hashchange", onHashChange);
    bootstrap();

    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    persistSession(session);
  }, [session]);

  useEffect(() => {
    persistItineraryId(activeItineraryId);
  }, [activeItineraryId]);

  const filteredBookings = useMemo(() => {
    if (!session?.userId) return [];
    return bookings.filter((booking) => String(booking.userId) === String(session.userId));
  }, [bookings, session]);

  const activeItinerary = useMemo(() => {
    if (!activeItineraryId) return null;
    return bookings.find((booking) => String(booking.id) === String(activeItineraryId)) || null;
  }, [activeItineraryId, bookings]);

  const selectedFlight = useMemo(
    () => allFlights.find((flight) => String(flight.id) === String(selectedFlightId)) || null,
    [allFlights, selectedFlightId]
  );

  const itineraryMeta = useMemo(() => getBookingMeta(activeItinerary, now), [activeItinerary, now]);

  async function bootstrap() {
    setBusy((current) => ({ ...current, bootstrap: true }));
    setError("");

    try {
      const [flights, airportsResponse] = await Promise.all([
        api.listFlights({ sort: filters.sort }),
        api.listAirports().catch(() => [])
      ]);

      const normalizedFlights = Array.isArray(flights) ? flights : [];
      setAllFlights(normalizedFlights);
      setSearchResults(normalizedFlights);
      setAirports(Array.isArray(airportsResponse) ? airportsResponse : []);

      if (session?.userId) {
        await refreshBookings(true);
      } else {
        setBookings([]);
      }
    } catch (err) {
      setError(err.message || "Unable to load the website right now.");
    } finally {
      setBusy((current) => ({ ...current, bootstrap: false }));
    }
  }

  async function refreshBookings(silent = false) {
    setBusy((current) => ({ ...current, bookingsRefresh: !silent }));

    try {
      const response = await api.listBookings();
      setBookings(Array.isArray(response) ? response : []);
    } catch (err) {
      if (!silent) {
        setError(err.message || "Unable to refresh bookings.");
      }
    } finally {
      setBusy((current) => ({ ...current, bookingsRefresh: false }));
    }
  }

  async function handleSearch(event) {
    event.preventDefault();
    setBusy((current) => ({ ...current, search: true }));
    setError("");

    try {
      const payload = { sort: filters.sort };

      if (filters.route) payload.trips = filters.route;
      if (filters.tripDate) payload.tripDate = filters.tripDate;
      if (filters.travellers) payload.travellers = filters.travellers;
      if (filters.minPrice || filters.maxPrice) {
        payload.price = `${filters.minPrice || 0}-${filters.maxPrice || ""}`;
      }

      const response = await api.listFlights(payload);
      const flights = Array.isArray(response) ? response : [];
      setSearchResults(flights);

      if (!flights.length) {
        setToast("No flights matched those filters. Try widening the search.");
      }
    } catch (err) {
      setError(err.message || "Unable to search flights.");
    } finally {
      setBusy((current) => ({ ...current, search: false }));
    }
  }

  function resetSearch() {
    setFilters(initialFilters);
    setSearchResults(allFlights);
    setToast("Showing all available flights.");
    setError("");
  }

  async function handleSignup(event) {
    event.preventDefault();
    setBusy((current) => ({ ...current, signup: true }));
    setError("");
    setToast("");

    try {
      await api.signup({
        email: signupForm.email.trim(),
        password: signupForm.password
      });
      setSignupForm(initialAuthForm);
      setToast("Account created. You can log in now.");
    } catch (err) {
      setError(err.message || "Unable to create account.");
    } finally {
      setBusy((current) => ({ ...current, signup: false }));
    }
  }

  async function handleLogin(event) {
    event.preventDefault();
    setBusy((current) => ({ ...current, login: true }));
    setError("");
    setToast("");

    try {
      const response = await api.login({
        email: loginForm.email.trim(),
        password: loginForm.password
      });

      const token = response?.token || response;
      const payload = parseJwtPayload(token);

      if (!payload?.id) {
        throw new Error("Login succeeded but the session could not be restored.");
      }

      setSession({
        token,
        email: payload.email || loginForm.email.trim(),
        userId: String(payload.id)
      });

      setLoginForm(initialAuthForm);
      setToast("You are logged in. You can now reserve seats.");
      await refreshBookings(true);
      navigate(route === "account" ? "flights" : route);
    } catch (err) {
      setError(err.message || "Unable to log in.");
    } finally {
      setBusy((current) => ({ ...current, login: false }));
    }
  }

  function handleLogout() {
    setSession(null);
    setBookings([]);
    setActiveItineraryId("");
    setToast("You have been logged out.");
    navigate("home");
  }

  async function openSeatMap(flight, silent = false) {
    if (!flight) return;

    if (!silent) {
      setBusy((current) => ({ ...current, booking: String(flight.id), seatMap: true }));
    }

    setSelectedFlightId(String(flight.id));
    setFlightSeats([]);
    setSeatMapSelection([]);
    navigate("seats");

    try {
      const response = await api.listFlightSeats(flight.id);
      setFlightSeats(Array.isArray(response) ? response : []);
    } catch (err) {
      setError(err.message || "Unable to load seats for this flight.");
    } finally {
      if (!silent) {
        setBusy((current) => ({ ...current, booking: "", seatMap: false }));
      }
    }
  }

  async function handleReserveSeat(flight) {
    setError("");
    setToast("");
    await openSeatMap(flight);
  }

  function toggleSeatSelection(seatId) {
    setSeatMapSelection((current) =>
      current.includes(seatId) ? current.filter((id) => id !== seatId) : [...current, seatId]
    );
  }

  async function refreshSelectedFlightSeats() {
    if (!selectedFlight) return;
    setBusy((current) => ({ ...current, seatMap: true }));
    try {
      const response = await api.listFlightSeats(selectedFlight.id);
      setFlightSeats(Array.isArray(response) ? response : []);
    } catch (err) {
      setError(err.message || "Unable to refresh seats for this flight.");
    } finally {
      setBusy((current) => ({ ...current, seatMap: false }));
    }
  }

  async function handleSeatMapBooking() {
    setError("");
    setToast("");

    if (!selectedFlight) {
      setError("Choose a flight before creating a booking.");
      return;
    }

    if (!session?.userId) {
      setError("Please log in before creating a booking.");
      navigate("account");
      return;
    }

    if (!seatMapSelection.length) {
      setError("Select at least one seat before creating the booking.");
      return;
    }

    setBusy((current) => ({ ...current, seatMap: true }));

    try {
      const response = await api.createBooking({
        flightId: Number(selectedFlight.id),
        userId: Number(session.userId),
        seatIds: seatMapSelection
      });

      const createdBooking = Array.isArray(response) ? response[0] : response;
      if (!createdBooking?.id) {
        throw new Error("Booking was created but no itinerary was returned.");
      }

      setBookings((current) => {
        const remaining = current.filter((booking) => String(booking.id) !== String(createdBooking.id));
        return [createdBooking, ...remaining];
      });
      setActiveItineraryId(String(createdBooking.id));
      setDemoPayment((current) => ({
        ...current,
        travelerName: session.email || current.travelerName
      }));
      setToast("Seats reserved. Complete payment before the itinerary expires.");
      setSeatMapSelection([]);
      navigate("itinerary");
      void refreshBookings(true);
      await bootstrap();
    } catch (err) {
      setError(
        err.message ||
          "Unable to create booking. If this keeps happening, the flights and booking services may be out of sync."
      );
      await refreshSelectedFlightSeats();
    } finally {
      setBusy((current) => ({ ...current, seatMap: false }));
    }
  }

  async function handleDemoPayment(event) {
    event.preventDefault();
    setError("");
    setToast("");

    if (!activeItinerary) {
      setError("There is no active itinerary to pay for.");
      return;
    }

    if (activeItinerary.status === "booked") {
      setToast("This booking has already been paid.");
      return;
    }

    if (activeItinerary.status === "cancelled" || itineraryMeta.expired) {
      setError("This itinerary has expired. Please create a new booking.");
      return;
    }

    setBusy((current) => ({ ...current, payment: true }));

    try {
      await api.makePayment({
        bookingId: Number(activeItinerary.id),
        userId: Number(activeItinerary.userId),
        totalCost: Number(activeItinerary.totalCost)
      });

      setBookings((current) =>
        current.map((booking) =>
          String(booking.id) === String(activeItinerary.id)
            ? { ...booking, status: "booked" }
            : booking
        )
      );
      await refreshBookings(true);
      setToast("Demo payment completed. Your itinerary is now confirmed.");
    } catch (err) {
      setError(err.message || "Unable to complete demo payment.");
    } finally {
      setBusy((current) => ({ ...current, payment: false }));
    }
  }

  const stats = [
    { label: "Flights in network", value: allFlights.length },
    { label: "Routes available", value: routeOptions(airports).length },
    { label: "Open seats", value: allFlights.reduce((sum, item) => sum + Number(item.totalSeats || 0), 0) },
    { label: "Service window", value: "24 x 7" }
  ];

  const pageTitle =
    route === "home"
      ? "Plan trips with a smooth search-to-payment journey."
      : route === "flights"
        ? "Search flights and reserve seats with live backend filters."
        : route === "seats"
          ? "Choose exact seats from the live seat map before creating a booking."
          : route === "itinerary"
            ? "Review your itinerary before the booking window expires."
            : "Create an account, log in, and manage your booking session.";

  return (
    <div className="app-shell">
      <div className="background-orb orb-a" />
      <div className="background-orb orb-b" />
      <div className="background-orb orb-c" />

      <AppHeader route={route} session={session} onLogout={handleLogout} />
      <PageHero busy={busy} pageTitle={pageTitle} />
      <FeedbackBanner error={error} toast={toast} />

      {route === "home" ? (
        <HomePage onAccount={() => navigate("account")} onSearchFlights={() => navigate("flights")} stats={stats} />
      ) : null}

      {route === "flights" ? (
        <FlightsPage
          airports={airports}
          busy={busy}
          filters={filters}
          onChangeFilters={setFilters}
          onGoAccount={() => navigate("account")}
          onReserve={handleReserveSeat}
          onReset={resetSearch}
          onSearch={handleSearch}
          results={searchResults}
          session={session}
        />
      ) : null}

      {route === "seats" ? (
        <SeatMapPage
          flight={selectedFlight}
          onBackToFlights={() => navigate("flights")}
          onBookSeats={handleSeatMapBooking}
          onRefreshSeats={refreshSelectedFlightSeats}
          onToggleSeat={toggleSeatSelection}
          seatMapBusy={busy.seatMap}
          seatMapSelection={seatMapSelection}
          seats={flightSeats}
          session={session}
        />
      ) : null}

      {route === "itinerary" ? (
        <ItineraryPage
          booking={activeItinerary}
          bookingsRefresh={busy.bookingsRefresh}
          meta={itineraryMeta}
          onPay={handleDemoPayment}
          onPaymentChange={setDemoPayment}
          onRefresh={() => refreshBookings()}
          onSearchFlights={() => navigate("flights")}
          paymentBusy={busy.payment}
          paymentForm={demoPayment}
          session={session}
        />
      ) : null}

      {route === "account" ? (
        <AccountPage
          bookings={filteredBookings}
          busy={busy}
          loginForm={loginForm}
          onLogin={handleLogin}
          onLoginChange={setLoginForm}
          onOpenItinerary={(bookingId) => {
            setActiveItineraryId(String(bookingId));
            navigate("itinerary");
          }}
          onSignup={handleSignup}
          onSignupChange={setSignupForm}
          session={session}
          signupForm={signupForm}
        />
      ) : null}
    </div>
  );
}

export default App;
