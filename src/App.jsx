import { useState, useEffect } from "react";
import TransportSelector from "./components/TransportSelector";
import JourneyInput from "./components/JourneyInput";
import AlertPanel from "./components/AlertPanel";
import StatusMonitor from "./components/StatusMonitor";

function App() {
  const [transportMode, setTransportMode] = useState("bus");
  const [currentLocation, setCurrentLocation] = useState(null);
  const [destination, setDestination] = useState("");
  const [alerts, setAlerts] = useState([]);
  const [journeyActive, setJourneyActive] = useState(false);
  const [upcomingStops, setUpcomingStops] = useState([]);
  const [loading, setLoading] = useState(false);

  // Get user's current location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.watchPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy
          });
        },
        (error) => {
          console.error("Geolocation error:", error);
        }
      );
    }
  }, []);

  // Monitor journey and detect nearby stops
  useEffect(() => {
    if (journeyActive && currentLocation && destination) {
      checkForNearbyStops();
    }
  }, [currentLocation, journeyActive, destination, transportMode]);

  const checkForNearbyStops = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3001/api/nearby-stops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          latitude: currentLocation.lat,
          longitude: currentLocation.lng,
          destination: destination,
          transportMode: transportMode,
          radius: 500 // meters
        })
      });
      
      const data = await response.json();
      if (data.nearbyStops) {
        setUpcomingStops(data.nearbyStops);
        
        // Check if any stop is drop-off point
        const dropoffPoints = data.nearbyStops.filter(stop => stop.isDropoff);
        if (dropoffPoints.length > 0) {
          addAlert(dropoffPoints[0]);
        }
      }
    } catch (error) {
      console.error("Error checking stops:", error);
    } finally {
      setLoading(false);
    }
  };

  const addAlert = (stop) => {
    const newAlert = {
      id: Date.now(),
      stop: stop.name,
      distance: stop.distance,
      transportMode: transportMode,
      timestamp: new Date(),
      type: stop.isDropoff ? "dropoff" : "approaching"
    };
    setAlerts([newAlert, ...alerts]);
    
    // Auto-dismiss after 30 seconds
    setTimeout(() => {
      setAlerts(prev => prev.filter(a => a.id !== newAlert.id));
    }, 30000);
  };

  const startJourney = async (dest) => {
    setDestination(dest);
    setJourneyActive(true);
    setAlerts([]);
  };

  const endJourney = () => {
    setJourneyActive(false);
    setDestination("");
    setUpcomingStops([]);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚆 Smart Transport Alert</h1>
        <p>Never miss your stop again</p>
      </header>

      {!journeyActive ? (
        <div className="setup-container">
          <TransportSelector 
            mode={transportMode} 
            setMode={setTransportMode} 
          />
          <JourneyInput 
            transportMode={transportMode}
            onStartJourney={startJourney}
            currentLocation={currentLocation}
          />
        </div>
      ) : (
        <div className="journey-container">
          <StatusMonitor 
            transportMode={transportMode}
            destination={destination}
            currentLocation={currentLocation}
            upcomingStops={upcomingStops}
            loading={loading}
            onEndJourney={endJourney}
          />
          <AlertPanel 
            alerts={alerts}
            upcomingStops={upcomingStops}
          />
        </div>
      )}
    </div>
  );
}

export default App;