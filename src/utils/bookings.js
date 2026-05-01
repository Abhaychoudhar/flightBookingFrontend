import { BOOKING_WINDOW_MS } from "../constants/app";

export function getBookingMeta(booking, now) {
  if (!booking?.createdAt) {
    return {
      remainingMs: 0,
      expired: true,
      label: "No active timer"
    };
  }

  const deadline = new Date(booking.createdAt).getTime() + BOOKING_WINDOW_MS;
  const remainingMs = Math.max(0, deadline - now);
  const minutes = Math.floor(remainingMs / 60000);
  const seconds = Math.floor((remainingMs % 60000) / 1000);

  return {
    remainingMs,
    expired: remainingMs <= 0,
    label: `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")} remaining`
  };
}
