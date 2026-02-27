import React from "react";

function AlertPanel({ alerts, upcomingStops }) {
  return (
    <div className="alert-panel">
      {alerts.length === 0 ? (
        <div className="no-alerts">
          <p>No active alerts</p>
        </div>
      ) : (
        <div className="alerts-container">
          {alerts.map((alert) => (
            <div key={alert.id} className={`alert alert-${alert.type}`}>
              <div className="alert-icon">
                {alert.type === "dropoff" ? "🚪" : "⏰"}
              </div>
              <div className="alert-content">
                <h4>{alert.type === "dropoff" ? "⚠️ APPROACHING DROP-OFF" : "Upcoming Stop"}</h4>
                <p className="alert-stop">{alert.stop}</p>
                <p className="alert-distance">
                  {alert.distance < 1000
                    ? `${alert.distance}m away`
                    : `${(alert.distance / 1000).toFixed(1)}km away`
                  }
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {upcomingStops.length > 0 && (
        <div className="upcoming-stops">
          <h3>📍 Upcoming Stops</h3>
          <div className="stops-list">
            {upcomingStops.slice(0, 5).map((stop, index) => (
              <div key={index} className={`stop-item ${stop.isDropoff ? "dropoff" : ""}`}>
                <span className="stop-number">{index + 1}</span>
                <div className="stop-info">
                  <p className="stop-name">{stop.name}</p>
                  <p className="stop-distance">
                    {stop.distance < 1000
                      ? `${stop.distance}m`
                      : `${(stop.distance / 1000).toFixed(1)}km`
                    }
                  </p>
                </div>
                {stop.isDropoff && <span className="dropoff-badge">DROP-OFF</span>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default AlertPanel;
