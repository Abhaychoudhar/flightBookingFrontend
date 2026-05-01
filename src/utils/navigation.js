import { ROUTES } from "../constants/app";

export function getRouteFromHash() {
  const current = window.location.hash.replace(/^#\/?/, "");
  return ROUTES.includes(current) ? current : "home";
}

export function navigate(nextRoute) {
  window.location.hash = `/${nextRoute}`;
}

export function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
