const FLIGHTS_API_BASE_URL = (
  import.meta.env.VITE_FLIGHTS_API_BASE_URL || "http://localhost:5000/api/v1"
).replace(/\/+$/, "");

const BOOKINGS_API_BASE_URL = (
  import.meta.env.VITE_BOOKINGS_API_BASE_URL || "http://localhost:4000/api/v1"
).replace(/\/+$/, "");

function normalizePayload(payload) {
  if (Array.isArray(payload?.message) || (payload?.message && typeof payload.message === "object")) {
    return payload.message;
  }

  if (Array.isArray(payload?.data) || (payload?.data && typeof payload.data === "object")) {
    return payload.data;
  }

  return payload;
}

async function request(baseUrl, path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  let body = null;
  try {
    body = await response.json();
  } catch (error) {
    body = null;
  }

  if (!response.ok) {
    const message =
      body?.message ||
      body?.error?.message ||
      body?.error?.explanation?.join(", ") ||
      "Request failed";
    throw new Error(Array.isArray(message) ? message.join(", ") : message);
  }

  return normalizePayload(body);
}

export function toQueryString(filters) {
  const query = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && `${value}`.trim() !== "") {
      query.set(key, value);
    }
  });

  const serialized = query.toString();
  return serialized ? `?${serialized}` : "";
}

export const api = {
  listFlights(filters = {}) {
    return request(FLIGHTS_API_BASE_URL, `/flights${toQueryString(filters)}`);
  },
  listFlightSeats(flightId) {
    return request(FLIGHTS_API_BASE_URL, `/flights/${flightId}/seats`);
  },
  listCities() {
    return request(FLIGHTS_API_BASE_URL, "/cities");
  },
  listAirports() {
    return request(FLIGHTS_API_BASE_URL, "/airports");
  },
  listAirplanes() {
    return request(FLIGHTS_API_BASE_URL, "/airplanes");
  },
  createCity(payload) {
    return request(FLIGHTS_API_BASE_URL, "/cities", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  createAirport(payload) {
    return request(FLIGHTS_API_BASE_URL, "/airports", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  createAirplane(payload) {
    return request(FLIGHTS_API_BASE_URL, "/airplanes", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  createFlight(payload) {
    return request(FLIGHTS_API_BASE_URL, "/flights", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  listBookings() {
    return request(BOOKINGS_API_BASE_URL, "/bookings");
  },
  signup(payload) {
    return request(BOOKINGS_API_BASE_URL, "/bookings/signup", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  login(payload) {
    return request(BOOKINGS_API_BASE_URL, "/bookings/login", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  createBooking(payload) {
    return request(BOOKINGS_API_BASE_URL, "/bookings", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  makePayment(payload) {
    return request(BOOKINGS_API_BASE_URL, "/bookings/payments", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  }
};

export const serviceConfig = {
  flightsBaseUrl: FLIGHTS_API_BASE_URL,
  bookingsBaseUrl: BOOKINGS_API_BASE_URL
};
