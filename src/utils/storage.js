export function loadStoredSession() {
  try {
    const raw = window.localStorage.getItem("flightbridge-session");
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

export function persistSession(session) {
  try {
    if (session) {
      window.localStorage.setItem("flightbridge-session", JSON.stringify(session));
    } else {
      window.localStorage.removeItem("flightbridge-session");
    }
  } catch (error) {
    // Ignore storage failures and keep the session in memory.
  }
}

export function loadStoredItineraryId() {
  try {
    return window.localStorage.getItem("flightbridge-itinerary") || "";
  } catch (error) {
    return "";
  }
}

export function persistItineraryId(bookingId) {
  try {
    if (bookingId) {
      window.localStorage.setItem("flightbridge-itinerary", bookingId);
    } else {
      window.localStorage.removeItem("flightbridge-itinerary");
    }
  } catch (error) {
    // Ignore storage failures and keep the itinerary in memory.
  }
}
