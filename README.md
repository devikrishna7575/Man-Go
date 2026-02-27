# Smart Transport Alert System 🚆

A modern web application that detects your drop-off locations while using public transport (buses, trains, metro, trams, ferries) and alerts you when you're approaching your destination.

## Features

✨ **Multi-Transport Support**
- Bus, Train, Metro, Tram, and Ferry
- Easy mode switching with beautiful UI

📍 **Real-time Location Tracking**
- GPS-based location monitoring
- Continuous scanning for nearby stops
- Automatic drop-off point detection

⏰ **Smart Alerts**
- Proximity-based notifications
- Distance and time estimations
- Upcoming stops preview

🎨 **Modern UI**
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Intuitive user experience

## Project Structure

```
Man-Go/
├── src/
│   ├── components/
│   │   ├── TransportSelector.jsx    # Transport mode selection
│   │   ├── JourneyInput.jsx         # Destination input with autocomplete
│   │   ├── AlertPanel.jsx           # Real-time alerts display
│   │   └── StatusMonitor.jsx        # Journey status tracking
│   ├── App.jsx                      # Main application component
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Modern styling
├── server/
│   ├── server.js                    # Express backend
│   ├── utils/location.js            # Geolocation utilities
│   └── data/stops.js                # Transit stops database
├── vite.config.js                   # Vite configuration
└── package.json                     # Dependencies
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Frontend Setup

```bash
# Install frontend dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup

```bash
# Navigate to server directory
cd server

# Install backend dependencies
npm install

# Start backend server
npm start

# Or for development with auto-reload
npm run dev
```

The backend will be available at `http://localhost:3001`

## Usage

1. **Start the Application**
   - Open terminal 1: `npm run dev` (from root directory)
   - Open terminal 2: `cd server && npm start`

2. **Select Transport Mode**
   - Choose your preferred transport type (Bus, Train, Metro, Tram, Ferry)

3. **Enter Your Destination**
   - Type or select your destination from suggestions
   - Enable location services in your browser

4. **Start Journey**
   - Click "Start Journey" button
   - System begins monitoring your location

5. **Monitor Alerts**
   - View upcoming stops in real-time
   - Get alerts when approaching your destination
   - Distance and estimated time displayed

## API Endpoints

### POST `/api/nearby-stops`
Finds nearby stops and detects drop-off points
```json
{
  "latitude": 40.7128,
  "longitude": -74.006,
  "destination": "Times Square",
  "transportMode": "bus",
  "radius": 500
}
```

### POST `/api/autocomplete`
Provides stop suggestions based on input
```json
{
  "query": "Grand",
  "transportMode": "train"
}
```

### GET `/api/stops/:transportMode`
Returns all stops for a transport mode
```
GET /api/stops/bus
```

### POST `/api/journey-stats`
Returns journey statistics
```json
{
  "latitude": 40.7128,
  "longitude": -74.006,
  "destination": "Times Square",
  "transportMode": "bus"
}
```

### GET `/api/health`
Health check endpoint

## Technologies Used

### Frontend
- React 19
- Vite
- Modern CSS with Flexbox/Grid
- Geolocation API

### Backend
- Node.js
- Express.js
- CORS enabled
- Haversine formula for distance calculation

## Customization

### Add New Transport Mode
1. Update `TRANSPORT_MODES` in `TransportSelector.jsx`
2. Add stops data in `server/data/stops.js`
3. Update transport speed in `estimateTimeToStop()` (location.js)

### Update Stops Database
Edit `server/data/stops.js` to add your local transit stops:
```javascript
const stopsDatabase = {
  bus: [
    { id: "B1", name: "Your Stop", lat: 40.7128, lng: -74.006 },
    // Add more stops...
  ]
}
```

### Modify Geolocation Radius
Change the `radius` parameter in API calls (default: 500m)

## Performance Tips

- Stops database can be replaced with API calls to a real transit database
- Consider implementing caching for frequent queries
- Use clustering for large datasets of stops
- Implement database with proper indexing for coordinates

## Future Enhancements

- Integration with real-time transit APIs (Google Maps, OpenTripPlanner)
- Sound and vibration alerts
- Journey history and statistics
- Multiple destination support
- Accessibility features
- Push notifications
- Offline mode with local stops cache

## Troubleshooting

### Port Already in Use
```bash
# Change port in server.js or kill existing process
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

### CORS Errors
- Backend CORS is enabled, ensure both servers are running
- Check firewall settings

### Location Not Working
- Make sure HTTPS is used (or localhost for HTTP)
- Browser location permission must be granted
- Check device location services are enabled

### Stops Not Appearing
- Verify your coordinates are within sample data range
- Check browser console for API errors
- Ensure backend is running on port 3001

## License

MIT License - Feel free to use and modify

## Support

For issues or questions, check the console logs in both frontend and backend for detailed error messages.
