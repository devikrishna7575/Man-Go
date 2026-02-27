#!/usr/bin/env node

/**
 * Quick API Testing Guide
 * Use this file to test the backend API endpoints
 * 
 * To run: node test-api.js
 */

const API_BASE_URL = "http://localhost:3001/api";

async function testAPI() {
  console.log("\n🚆 Smart Transport Alert System - API Testing\n");
  console.log("=" .repeat(50));

  try {
    // Test 1: Health Check
    console.log("\n✓ Test 1: Health Check");
    const healthResponse = await fetch(`${API_BASE_URL.replace('/api', '')}/api/health`);
    const healthData = await healthResponse.json();
    console.log("Status:", healthData.status);

    // Test 2: Get all bus stops
    console.log("\n✓ Test 2: Get Bus Stops");
    const busResponse = await fetch(`${API_BASE_URL}/stops/bus`);
    const busData = await busResponse.json();
    console.log(`Found ${busData.stops.length} bus stops`);
    console.log("Sample stops:", busData.stops.slice(0, 2));

    // Test 3: Autocomplete
    console.log("\n✓ Test 3: Autocomplete Search");
    const autocompleteResponse = await fetch(`${API_BASE_URL}/autocomplete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: "Grand",
        transportMode: "train"
      })
    });
    const suggestions = await autocompleteResponse.json();
    console.log("Suggestions for 'Grand':", suggestions.suggestions);

    // Test 4: Nearby Stops
    console.log("\n✓ Test 4: Nearby Stops Detection");
    const nearbyResponse = await fetch(`${API_BASE_URL}/nearby-stops`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        latitude: 40.7128,
        longitude: -74.006,
        destination: "Times Square",
        transportMode: "bus",
        radius: 1000
      })
    });
    const nearbyData = await nearbyResponse.json();
    console.log(`Found ${nearbyData.nearbyStops.length} nearby stops`);
    if (nearbyData.nearbyStops.length > 0) {
      console.log("Nearest stop:", nearbyData.nearbyStops[0]);
    }

    // Test 5: Journey Stats
    console.log("\n✓ Test 5: Journey Statistics");
    const statsResponse = await fetch(`${API_BASE_URL}/journey-stats`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        latitude: 40.7128,
        longitude: -74.006,
        destination: "Central Station",
        transportMode: "bus"
      })
    });
    const statsData = await statsResponse.json();
    console.log("Journey Stats:", {
      totalStops: statsData.totalStops,
      nearestStopName: statsData.nearestStop?.name,
      distance: `${statsData.estimatedDistance.toFixed(0)}m`
    });

    console.log("\n" + "=".repeat(50));
    console.log("\n✅ All tests completed successfully!\n");

  } catch (error) {
    console.error("\n❌ Error testing API:");
    console.error("Make sure the backend server is running on port 3001");
    console.error("Error:", error.message);
    process.exit(1);
  }
}

// Run tests
testAPI();
