import React from "react";

const TRANSPORT_ICONS = {
  bus: "🚌",
  train: "🚆",
  metro: "🚇",
  tram: "🚊",
  ferry: "⛴️"
};

function StatusMonitor({
  transportMode,
  destination,
  currentLocation,
  upcomingStops,
  loading,
  onEndJourney
}) {
  const nearestStop = upcomingStops.length > 0 ? upcomingStops[0] : null;

  return (
    <div className="status-monitor">
      <div className="journey-header">
        <div className="journey-info">
          <h2>
            {TRANSPORT_ICONS[transportMode]} {transportMode.toUpperCase()} Journey
          </h2>
          <p className="destination-text">to <strong>{destination}</strong></p>
        </div>
        <button className="end-journey-btn" onClick={onEndJourney}>
          End Journey
        </button>
      </div>

      <div className="status-grid">
        <div className="status-card">
          <h3>Current Location</h3>
          {currentLocation ? (
            <div>
              <p className="coordinates">
                {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
              </p>
              <p className="accuracy">±{currentLocation.accuracy.toFixed(0)}m</p>
            </div>
          ) : (
            <p>Getting location...</p>
          )}
        </div>

        <div className="status-card">
          <h3>Nearest Stop</h3>
          {nearestStop ? (
            <div>
              <p className="stop-name">{nearestStop.name}</p>
              <p className="distance">
                {nearestStop.distance < 1000
                  ? `${nearestStop.distance}m`
                  : `${(nearestStop.distance / 1000).toFixed(1)}km`
                }
              </p>
            </div>
          ) : (
            <p>Searching for stops...</p>
          )}
        </div>

        <div className="status-card">
          <h3>Upcoming Stops Count</h3>
          <p className="stops-count">{upcomingStops.length}</p>
        </div>
      </div>

      {loading && (
        <div className="loading-spinner">
          <p>Scanning for stops...</p>
        </div>
      )}
    </div>
  );
}

export default StatusMonitor;
