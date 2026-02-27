/**
 * Calculate distance between two GPS coordinates using Haversine formula
 * Returns distance in meters
 */
export function calculateDistance(location1, location2) {
  const R = 6371000; // Earth's radius in meters
  const lat1Rad = (location1.lat * Math.PI) / 180;
  const lat2Rad = (location2.lat * Math.PI) / 180;
  const deltaLat = ((location2.lat - location1.lat) * Math.PI) / 180;
  const deltaLng = ((location2.lng - location1.lng) * Math.PI) / 180;

  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1Rad) *
      Math.cos(lat2Rad) *
      Math.sin(deltaLng / 2) *
      Math.sin(deltaLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Detect if a stop is the drop-off point based on destination matching
 */
export function detectDropoffPoint(stopName, destination) {
  const normalizedStop = stopName.toLowerCase().trim();
  const normalizedDest = destination.toLowerCase().trim();

  // Exact match
  if (normalizedStop === normalizedDest) {
    return true;
  }

  // Partial match with common keywords
  const keywords = normalizedDest.split(" ");
  return keywords.every((keyword) => normalizedStop.includes(keyword));
}

/**
 * Get nearby stops within a certain radius
 */
export function getNearbyStops(userLocation, allStops, radius = 500) {
  return allStops
    .map((stop) => ({
      ...stop,
      distance: calculateDistance(userLocation, { lat: stop.lat, lng: stop.lng })
    }))
    .filter((stop) => stop.distance <= radius)
    .sort((a, b) => a.distance - b.distance);
}

/**
 * Estimate time to reach a stop based on transport mode and distance
 */
export function estimateTimeToStop(distance, transportMode) {
  const speeds = {
    bus: 40, // km/h
    train: 80,
    metro: 60,
    tram: 25,
    ferry: 20
  };

  const speed = speeds[transportMode] || 40;
  const timeMinutes = (distance / 1000 / speed) * 60; // in minutes

  return Math.ceil(timeMinutes);
}
