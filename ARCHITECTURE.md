# 🏗️ Smart Transport Alert System - Architecture Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  React Frontend Application (Port 5175)                  │  │
│  │                                                           │  │
│  │  ┌─────────────────────────────────────────────────┐    │  │
│  │  │ App.jsx (Main Component)                        │    │  │
│  │  │ - Geolocation Tracking                          │    │  │
│  │  │ - Journey State Management                       │    │  │
│  │  │ - API Communication                             │    │  │
│  │  └─────────────────────────────────────────────────┘    │  │
│  │                      │                                    │  │
│  │  ┌────────────────────┼────────────────────┐             │  │
│  │  │                    │                    │             │  │
│  │  ▼                    ▼                    ▼             │  │
│  │ ┌────────┐    ┌───────────┐    ┌────────────┐           │  │
│  │ │Selector│    │  Input    │    │  Monitor   │           │  │
│  │ │Component│    │Component  │    │ Component  │           │  │
│  │ └────────┘    └───────────┘    └────────────┘           │  │
│  │                                      │                   │  │
│  │  ┌──────────────────────────────────┴─────────────┐    │  │
│  │  │         Alerts Panel Component                 │    │  │
│  │  │ - Alert Notifications                          │    │  │
│  │  │ - Upcoming Stops Display                        │    │  │
│  │  └──────────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                          │                                      │
│                    ◄────►  HTTP/JSON                            │
│                          │                                      │
└─────────────────────────────────────────────────────────────────┘
         ▲                                          │
         │                                          ▼
    Requests                              Responses (Alerts, Stops)
         │                                          │
         └──────────────────────┬───────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                   NODE.JS BACKEND (Port 3001)                    │
│ ┌──────────────────────────────────────────────────────────┐   │
│ │  Express.js Server                                       │   │
│ │                                                          │   │
│ │  ROUTES:                                                 │   │
│ │  - POST /api/nearby-stops      (Detect stops in range)  │   │
│ │  - POST /api/autocomplete      (Location suggestions)   │   │
│ │  - GET  /api/stops/:mode       (Get all stops)          │   │
│ │  - POST /api/journey-stats     (Journey statistics)     │   │
│ │  - GET  /api/health            (Health check)           │   │
│ │                                                          │   │
│ └──────────────────────────────────────────────────────────┘   │
│                          │                                      │
│  ┌───────────────────────┼────────────────────┐                │
│  ▼                       ▼                    ▼                │
│ ┌──────────┐    ┌──────────────┐    ┌─────────────┐           │
│ │ Location │    │   Stops      │    │  Algorithm  │           │
│ │  Utils   │    │  Database    │    │   Logic     │           │
│ │          │    │              │    │             │           │
│ │- Haversine    │- Bus Stops    │    │- Nearby     │           │
│ │  Formula      │- Train Stops  │    │  Detection  │           │
│ │- Distance     │- Metro Stops  │    │- Dropoff    │           │
│ │  Calculation  │- Tram Stops   │    │  Point ID   │           │
│ │- Time         │- Ferry Stops  │    │- Matching   │           │
│ │  Estimation   │              │    │             │           │
│ └──────────────┘    └──────────────┘    └─────────────┘           │
│                                                          │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
┌─────────────┐
│   User App  │
│   Started   │
└──────┬──────┘
       │
       ▼
┌──────────────────────────┐
│ Request Transport Mode   │
│ & Destination from User  │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Enable GPS Tracking      │ ◄─── Browser Geolocation API
│ (Get Latitude/Longitude) │
└──────┬───────────────────┘
       │
       ▼
    ┌──────────────────────────────────┐
    │  Every 5 Seconds Loop            │
    └──────────────────────────────────┘
       │
       ▼
┌──────────────────────────┐
│ GET Current Location     │
│ (Updated GPS Data)       │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ POST /api/nearby-stops   │
│ Send: Lat, Lng, Dest,    │
│       Mode, Radius       │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ BACKEND PROCESSING       │
│                          │
│ 1. Load all stops for    │
│    transport mode        │
│ 2. Calculate distance    │
│    to each stop using    │
│    Haversine formula     │
│ 3. Filter by radius      │
│ 4. Sort by distance      │
│ 5. Check if any match    │
│    destination (=dropoff)│
│ 6. Return nearby stops   │
│    with dropoff status   │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Response: Nearby Stops   │
│ [{ name, distance,       │
│    isDropoff, ... }]     │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ FRONTEND PROCESSING      │
│                          │
│ 1. Display upcoming stops│
│ 2. Check for dropoff     │
│    points                │
│ 3. Generate alert if     │
│    dropoff detected      │
│ 4. Update UI with        │
│    distances             │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ User Sees:               │
│ - Nearest stop distance  │
│ - Upcoming stops list    │
│ - Alert notifications    │
│ - Progress tracking      │
└──────────────────────────┘
```

---

## Component Hierarchy

```
App
├── Header (Title & Subtitle)
├── (Setup Phase OR Journey Phase)
│
├─ SETUP PHASE (Before Journey):
│  │
│  ├─ TransportSelector
│  │  ├─ Mode Button (Bus)
│  │  ├─ Mode Button (Train)
│  │  ├─ Mode Button (Metro)
│  │  ├─ Mode Button (Tram)
│  │  └─ Mode Button (Ferry)
│  │
│  └─ JourneyInput
│     ├─ Location Display
│     ├─ Input Field (with Autocomplete)
│     │  └─ Dropdown (Suggestions)
│     └─ Start Button
│
└─ JOURNEY PHASE (During Journey):
   │
   ├─ StatusMonitor
   │  ├─ Journey Header
   │  │  ├─ Mode & Destination Display
   │  │  └─ End Journey Button
   │  │
   │  └─ Status Cards
   │     ├─ Current Location Card
   │     ├─ Nearest Stop Card
   │     └─ Upcoming Stops Count Card
   │
   └─ AlertPanel
      ├─ Active Alerts List
      │  └─ Alert Item (for each alert)
      │
      └─ Upcoming Stops Section
         └─ Stop Item (for each stop)
```

---

## Technology Stack

### Frontend
```
┌────────────────────────────┐
│  Browser / Client Side     │
├────────────────────────────┤
│  JavaScript/JSX            │
│  React 19                  │
│  Vite (Build Tool)         │
│  CSS 3 (Styling)           │
│  Geolocation API           │
│  Fetch API (HTTP)          │
└────────────────────────────┘
```

### Backend
```
┌────────────────────────────┐
│  Server / Backend          │
├────────────────────────────┤
│  Node.js Runtime           │
│  Express.js (Framework)    │
│  CORS (Cross-Origin)       │
│  Body Parser (JSON)        │
│  JavaScript (ESM)          │
└────────────────────────────┘
```

### Data Layer
```
┌────────────────────────────┐
│  Data Management           │
├────────────────────────────┤
│  In-Memory Database        │
│  (Stops Array/Objects)     │
│                            │
│  Future Options:           │
│  - PostgreSQL              │
│  - MongoDB                 │
│  - Firebase                │
│  - API Integrations        │
└────────────────────────────┘
```

---

## API Request/Response Flow

### 1. Nearby Stops Request
```
REQUEST:
POST /api/nearby-stops
{
  "latitude": 40.7128,
  "longitude": -74.006,
  "destination": "Times Square",
  "transportMode": "bus",
  "radius": 500
}

RESPONSE:
{
  "success": true,
  "userLocation": { lat: 40.7128, lng: -74.006 },
  "destination": "Times Square",
  "nearbyStops": [
    {
      "id": "B1",
      "name": "Central Station",
      "lat": 40.7138,
      "lng": -74.007,
      "distance": 156,        // meters
      "isDropoff": false
    },
    {
      "id": "B2",
      "name": "Times Square",
      "lat": 40.7198,
      "lng": -74.013,
      "distance": 742,
      "isDropoff": true       // ⚠️ ALERT!
    },
    ...
  ]
}
```

### 2. Autocomplete Request
```
REQUEST:
POST /api/autocomplete
{
  "query": "Times",
  "transportMode": "bus"
}

RESPONSE:
{
  "success": true,
  "suggestions": [
    "Times Square",
    "Times Station",
    "Times Terminal",
    ...
  ]
}
```

---

## Distance Calculation (Haversine Formula)

```
INPUT: Two GPS coordinates
  Location 1: (lat1, lng1)
  Location 2: (lat2, lng2)

PROCESS:
  1. Convert degrees to radians
  2. Calculate differences (Δlat, Δlng)
  3. Use Haversine formula:
     a = sin²(Δlat/2) + cos(lat1) × cos(lat2) × sin²(Δlng/2)
     c = 2 × atan2(√a, √(1−a))
     d = R × c
     where R = Earth radius (6,371 km)
  4. Return distance in meters

OUTPUT: Distance in meters
Example: 742m, 1.2km, etc.
```

---

## State Management (in App.jsx)

```
State Variables:
├─ transportMode       (bus|train|metro|tram|ferry)
├─ currentLocation     ({ lat, lng, accuracy })
├─ destination         (string)
├─ alerts              (array of alert objects)
├─ journeyActive       (boolean)
├─ upcomingStops       (array of stop objects)
└─ loading             (boolean for API calls)

Effects:
├─ Watch geolocation (runs once on mount)
└─ Monitor journey (runs whenever location/destination changes)

Functions:
├─ checkForNearbyStops()    (calls API every 5s)
├─ addAlert()               (creates new alert)
├─ startJourney()           (initializes journey)
└─ endJourney()             (cleans up)
```

---

## Future Enhancement Architecture

```
PHASE 2: Real Transit Data
├─ GTFS Feed Integration
├─ Google Maps API
├─ OpenTripPlanner
└─ Local Transit APIs

PHASE 3: Advanced Features
├─ User Accounts & History
├─ Push Notifications
├─ Sound/Vibration Alerts
└─ Offline Mode

PHASE 4: Optimization
├─ Database Caching
├─ Spatial Indexing
├─ WebSocket Real-time Updates
└─ CDN Distribution

PHASE 5: Analytics & Insights
├─ User Journey Tracking
├─ Popular Routes
├─ Peak Hour Analysis
└─ Recommendations
```

---

## Security & Scalability Considerations

### Current State
- ✓ Local development
- ✓ No authentication
- ✓ Sample data only
- ✓ Single server

### For Production
- [ ] User authentication (JWT/OAuth)
- [ ] API rate limiting
- [ ] Input validation
- [ ] HTTPS/TLS encryption
- [ ] Database caching (Redis)
- [ ] Server clustering
- [ ] Load balancing
- [ ] Error logging (Sentry)
- [ ] Monitoring (Prometheus)
- [ ] CDN for static assets

---

## Performance Metrics

### Current Performance
- Frontend load time: ~500ms
- API response time: ~100-200ms
- Location update interval: 5s
- Memory usage: ~50MB (varies)

### Optimization Targets
- Load time: <300ms
- API response: <50ms
- Location update: 2-3s
- Memory: <30MB

---

## File Relationship Diagram

```
index.html (Entry Point)
    │
    └─► main.jsx (React Root)
            │
            └─► App.jsx (Main App)
                    │
        ┌───────────┼──────────────┐
        │           │              │
    ┌───▼───┐   ┌───▼────┐   ┌───▼──────┐
    │useEff │   │useState │   │Geoloc API│
    │hooks  │   │hooks    │   │          │
    └───┬───┘   └─────────┘   └─────────┘
        │
    ┌───┴────────────────────────────────┐
    │   Component Import                 │
    │                                    │
    ├─ TransportSelector.jsx             │
    ├─ JourneyInput.jsx                  │
    ├─ StatusMonitor.jsx                 │
    └─ AlertPanel.jsx                    │
        │
        index.css (Styling)
```

---

This architecture is designed to be:
- **Scalable**: Easy to add more features
- **Maintainable**: Clear separation of concerns
- **Modular**: Components are independent
- **Extensible**: Ready for real data integration

---

**Ready to extend? Check the SETUP_SUMMARY.md for next steps!**
