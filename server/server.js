import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { calculateDistance, getNearbyStops, detectDropoffPoint } from "./utils/location.js";
import { getStops } from "./data/stops.js";

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes

/**
 * POST /api/nearby-stops
 * Finds nearby stops within a given radius and detects drop-off points
 */
app.post("/api/nearby-stops", (req, res) => {
  const { latitude, longitude, destination, transportMode, radius = 500 } = req.body;

  if (!latitude || !longitude || !destination || !transportMode) {
    return res.status(400).json({ error: "Missing required parameters" });
  }

  try {
    const userLocation = { lat: latitude, lng: longitude };
    const allStops = getStops(transportMode);

    // Filter stops within radius
    const nearbyStops = allStops
      .map((stop) => ({
        ...stop,
        distance: calculateDistance(userLocation, { lat: stop.lat, lng: stop.lng })
      }))
      .filter((stop) => stop.distance <= radius)
      .sort((a, b) => a.distance - b.distance);

    // Detect if any stop is the drop-off point
    const stopsWithDropoff = nearbyStops.map((stop) => ({
      ...stop,
      isDropoff: detectDropoffPoint(stop.name, destination)
    }));

    res.json({
      success: true,
      userLocation,
      destination,
      nearbyStops: stopsWithDropoff
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

/**
 * POST /api/autocomplete
 * Provides stop suggestions based on user input
 */
app.post("/api/autocomplete", (req, res) => {
  const { query, transportMode } = req.body;

  if (!query || !transportMode) {
    return res.status(400).json({ error: "Missing required parameters" });
  }

  try {
    const allStops = getStops(transportMode);
    const suggestions = allStops
      .filter((stop) => stop.name.toLowerCase().includes(query.toLowerCase()))
      .map((stop) => stop.name)
      .slice(0, 8);

    res.json({ success: true, suggestions });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

/**
 * GET /api/stops/:transportMode
 * Returns all stops for a specific transport mode
 */
app.get("/api/stops/:transportMode", (req, res) => {
  const { transportMode } = req.params;

  try {
    const stops = getStops(transportMode);
    res.json({ success: true, transportMode, stops });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

/**
 * POST /api/journey-stats
 * Returns statistics about current journey
 */
app.post("/api/journey-stats", (req, res) => {
  const { latitude, longitude, destination, transportMode } = req.body;

  try {
    const userLocation = { lat: latitude, lng: longitude };
    const allStops = getStops(transportMode);

    const nearbyStops = allStops
      .map((stop) => ({
        ...stop,
        distance: calculateDistance(userLocation, { lat: stop.lat, lng: stop.lng })
      }))
      .sort((a, b) => a.distance - b.distance);

    res.json({
      success: true,
      totalStops: nearbyStops.length,
      nearestStop: nearbyStops[0] || null,
      estimatedDistance: nearbyStops[0]?.distance || 0
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running", timestamp: new Date() });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✨ Transport Alert System Backend Running on Port ${PORT}`);
  console.log(`📍 API available at http://localhost:${PORT}`);
  console.log(`🔧 Available endpoints:`);
  console.log(`   POST /api/nearby-stops`);
  console.log(`   POST /api/autocomplete`);
  console.log(`   GET /api/stops/:transportMode`);
  console.log(`   POST /api/journey-stats`);
  console.log(`   GET /api/health\n`);
});

export default app;
