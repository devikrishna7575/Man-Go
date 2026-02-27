import React from "react";

const TRANSPORT_MODES = [
  { id: "bus", label: "Bus", icon: "🚌", color: "#FF6B6B" },
  { id: "train", label: "Train", icon: "🚆", color: "#4ECDC4" },
  { id: "metro", label: "Metro", icon: "🚇", color: "#45B7D1" },
  { id: "tram", label: "Tram", icon: "🚊", color: "#96CEB4" },
  { id: "ferry", label: "Ferry", icon: "⛴️", color: "#FFEAA7" }
];

function TransportSelector({ mode, setMode }) {
  return (
    <div className="transport-selector">
      <h2>Select Your Transport Mode</h2>
      <div className="mode-grid">
        {TRANSPORT_MODES.map((transport) => (
          <button
            key={transport.id}
            className={`mode-button ${mode === transport.id ? "active" : ""}`}
            style={{
              borderColor: transport.color,
              backgroundColor: mode === transport.id ? transport.color : "white"
            }}
            onClick={() => setMode(transport.id)}
          >
            <span className="mode-icon">{transport.icon}</span>
            <span className="mode-label">{transport.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default TransportSelector;
