export function hasCoordinates(item) {
  return Number.isFinite(item?.pickupLatitude) && Number.isFinite(item?.pickupLongitude);
}

export function mapUrlFor(item) {
  if (!hasCoordinates(item)) {
    return null;
  }
  return `https://www.google.com/maps/search/?api=1&query=${item.pickupLatitude},${item.pickupLongitude}`;
}

export function directionsUrl({ origin, destination }) {
  if (!origin || !hasCoordinates(destination)) {
    return mapUrlFor(destination);
  }
  return `https://www.google.com/maps/dir/?api=1&origin=${origin.latitude},${origin.longitude}&destination=${destination.pickupLatitude},${destination.pickupLongitude}`;
}

export function formatCoordinates(item) {
  if (!hasCoordinates(item)) {
    return 'No GPS coordinates attached';
  }
  return `${item.pickupLatitude}, ${item.pickupLongitude}`;
}

