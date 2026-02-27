import React, { useState } from "react";

function JourneyInput({ transportMode, onStartJourney, currentLocation }) {
  const [destination, setDestination] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const fetchSuggestions = async (input) => {
    if (input.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      const response = await fetch("http://localhost:3001/api/autocomplete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: input,
          transportMode: transportMode
        })
      });
      const data = await response.json();
      setSuggestions(data.suggestions || []);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  };

  const handleDestinationChange = (e) => {
    const value = e.target.value;
    setDestination(value);
    fetchSuggestions(value);
    setShowSuggestions(true);
  };

  const selectSuggestion = (suggestion) => {
    setDestination(suggestion);
    setShowSuggestions(false);
    setSuggestions([]);
  };

  const handleStartJourney = () => {
    if (!destination.trim()) {
      alert("Please enter a destination");
      return;
    }
    if (!currentLocation) {
      alert("Please enable location services");
      return;
    }
    onStartJourney(destination);
  };

  return (
    <div className="journey-input">
      <div className="location-info">
        {currentLocation && (
          <p className="location-status">
            📍 Location: {currentLocation.lat.toFixed(4)}, {currentLocation.lng.toFixed(4)}
          </p>
        )}
      </div>

      <div className="input-container">
        <input
          type="text"
          placeholder="Enter your destination..."
          value={destination}
          onChange={handleDestinationChange}
          onFocus={() => setShowSuggestions(true)}
          className="destination-input"
        />

        {showSuggestions && suggestions.length > 0 && (
          <div className="suggestions-dropdown">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="suggestion-item"
                onClick={() => selectSuggestion(suggestion)}
              >
                {suggestion}
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        className="start-journey-btn"
        onClick={handleStartJourney}
        disabled={!destination || !currentLocation}
      >
        Start Journey
      </button>
    </div>
  );
}

export default JourneyInput;
