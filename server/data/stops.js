/**
 * Sample database of stops for different transport modes
 * In production, this would be connected to a real database with actual transit data
 */

const stopsDatabase = {
  bus: [
    // Sample bus stops (you can replace with real coordinates and stops)
    { id: "B1", name: "Central Station", lat: 40.7128, lng: -74.006 },
    { id: "B2", name: "Main Street", lat: 40.7138, lng: -74.007 },
    { id: "B3", name: "Park Avenue", lat: 40.7148, lng: -74.008 },
    { id: "B4", name: "Downtown Terminal", lat: 40.7158, lng: -74.009 },
    { id: "B5", name: "City Hall", lat: 40.7168, lng: -74.01 },
    { id: "B6", name: "Library Square", lat: 40.7178, lng: -74.011 },
    { id: "B7", name: "Broadway Station", lat: 40.7188, lng: -74.012 },
    { id: "B8", name: "Times Square", lat: 40.7198, lng: -74.013 },
    { id: "B9", name: "Grand Central", lat: 40.7208, lng: -74.014 },
    { id: "B10", name: "Union Square", lat: 40.7218, lng: -74.015 }
  ],

  train: [
    { id: "T1", name: "Grand Central Terminal", lat: 40.7527, lng: -73.9772 },
    { id: "T2", name: "Penn Station", lat: 40.7505, lng: -73.9934 },
    { id: "T3", name: "Atlantic Terminal", lat: 40.6848, lng: -73.9771 },
    { id: "T4", name: "Jamaica Station", lat: 40.7002, lng: -73.8126 },
    { id: "T5", name: "Flushing Main Street", lat: 40.7659, lng: -73.8297 },
    { id: "T6", name: "Coney Island Terminal", lat: 40.5755, lng: -73.9848 },
    { id: "T7", name: "Clark Street", lat: 40.7039, lng: -73.9897 },
    { id: "T8", name: "Brooklyn Bridge", lat: 40.7061, lng: -73.9969 },
    { id: "T9", name: "Queensboro Plaza", lat: 40.7558, lng: -73.9486 },
    { id: "T10", name: "Bay Ridge", lat: 40.6159, lng: -74.0233 }
  ],

  metro: [
    { id: "M1", name: "Metro Center", lat: 38.8951, lng: -77.0369 },
    { id: "M2", name: "Gallery Place", lat: 38.8981, lng: -77.0228 },
    { id: "M3", name: "L'Enfant Plaza", lat: 38.8835, lng: -77.0271 },
    { id: "M4", name: "Union Station", lat: 38.897, lng: -77.0061 },
    { id: "M5", name: "Capitol South", lat: 38.8882, lng: -77.0174 },
    { id: "M6", name: "Archives Navy", lat: 38.8952, lng: -77.0181 },
    { id: "M7", name: "Archives Memorial", lat: 38.8841, lng: -77.0439 },
    { id: "M8", name: "Metro Stadium", lat: 38.8674, lng: -77.0275 },
    { id: "M9", name: "Near Smithsonian", lat: 38.8883, lng: -77.0262 },
    { id: "M10", name: "Farragut West", lat: 38.9004, lng: -77.0362 }
  ],

  tram: [
    { id: "TR1", name: "Tramway Central", lat: 52.52, lng: 13.405 },
    { id: "TR2", name: "Potsdamer Platz", lat: 52.5094, lng: 13.3658 },
    { id: "TR3", name: "Kurfürstendamm", lat: 52.5033, lng: 13.3333 },
    { id: "TR4", name: "Charlottenburg Palace", lat: 52.5211, lng: 13.2949 },
    { id: "TR5", name: "Brandenburg Gate", lat: 52.5163, lng: 13.3777 },
    { id: "TR6", name: "Reichstag", lat: 52.5196, lng: 13.376 },
    { id: "TR7", name: "Bellevue", lat: 52.5203, lng: 13.3614 },
    { id: "TR8", name: "Tiergarten", lat: 52.5146, lng: 13.3667 },
    { id: "TR9", name: "Zoological Garden", lat: 52.5083, lng: 13.3341 },
    { id: "TR10", name: "Südstern", lat: 52.4806, lng: 13.4054 }
  ],

  ferry: [
    { id: "F1", name: "Staten Island Ferry", lat: 40.6428, lng: -74.0693 },
    { id: "F2", name: "NYC Ferry Pier", lat: 40.7489, lng: -73.9680 },
    { id: "F3", name: "Red Hook Ferry Terminal", lat: 40.6795, lng: -74.0024 },
    { id: "F4", name: "Long Island City", lat: 40.7494, lng: -73.9663 },
    { id: "F5", name: "Rockaway Ferry", lat: 40.5795, lng: -73.8245 },
    { id: "F6", name: "East 90th Street", lat: 40.7789, lng: -73.9514 },
    { id: "F7", name: "Battery Park", lat: 40.7033, lng: -74.0170 },
    { id: "F8", name: "Governor's Island", lat: 40.6893, lng: -74.0177 },
    { id: "F9", name: "Williamsburg Ferry", lat: 40.7002, lng: -73.9554 },
    { id: "F10", name: "South Street Seaport", lat: 40.7070, lng: -74.0074 }
  ]
};

/**
 * Get stops for a specific transport mode
 */
export function getStops(transportMode) {
  const mode = transportMode.toLowerCase();
  return stopsDatabase[mode] || stopsDatabase.bus;
}

/**
 * Get all stops across all transport modes
 */
export function getAllStops() {
  return stopsDatabase;
}

/**
 * Add a new stop (for future database integration)
 */
export function addStop(transportMode, stop) {
  const mode = transportMode.toLowerCase();
  if (!stopsDatabase[mode]) {
    stopsDatabase[mode] = [];
  }
  stopsDatabase[mode].push(stop);
}

/**
 * Search stops by name across all modes
 */
export function searchStops(query) {
  const results = {};
  const searchQuery = query.toLowerCase();

  for (const [mode, stops] of Object.entries(stopsDatabase)) {
    results[mode] = stops.filter((stop) =>
      stop.name.toLowerCase().includes(searchQuery)
    );
  }

  return results;
}
