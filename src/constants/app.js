export const BOOKING_WINDOW_MS = 20 * 60 * 1000;

export const ROUTES = ["home", "flights", "seats", "itinerary", "account"];

export const initialFilters = {
  route: "",
  tripDate: "",
  travellers: "1",
  minPrice: "",
  maxPrice: "",
  sort: "price_ASC"
};

export const initialAuthForm = {
  email: "",
  password: ""
};

export const initialDemoPayment = {
  travelerName: "",
  cardNumber: "",
  expiry: "",
  cvv: ""
};
