## 🚆 Smart Transport Alert System - Quick Start Guide

### What is This?
A real-time alert system that detects your drop-off location while using public transport (buses, trains, metro, trams, ferries) and notifies you when you're approaching your destination.

### Prerequisites
- **Node.js** v16+ ([Download](https://nodejs.org))
- **npm** (comes with Node.js)
- Modern web browser with location access
- Windows/Mac/Linux

---

## 📦 Installation & Setup

### Option 1: Quick Start (Recommended)

1. **Open PowerShell/Terminal** in the `Man-Go` directory
2. **Run the setup batch file** (Windows):
   ```bash
   start-app.bat
   ```
   This will open two windows:
   - Backend server on `http://localhost:3001`
   - Frontend server on `http://localhost:5175`

3. **Open your browser** and go to `http://localhost:5175`
4. **Enable location services** when prompted
5. **Start using the app!**

---

### Option 2: Manual Setup

#### Terminal 1 - Backend Server
```bash
cd server
npm install  # (if not done yet)
node server.js
# Server will start on http://localhost:3001
```

#### Terminal 2 - Frontend Server
```bash
npm install  # (if not done yet)
npm run dev
# App will start on http://localhost:5175
```

---

## 🎯 How to Use

### Step 1: Select Transport Mode
Click one of the transport buttons:
- 🚌 Bus
- 🚆 Train
- 🚇 Metro
- 🚊 Tram
- ⛴️ Ferry

### Step 2: Enter Destination
Type your destination (e.g., "Grand Central", "Central Station")
- Suggestions will appear as you type
- Select from the dropdown or type custom destination

### Step 3: Start Journey
Click **"Start Journey"** button
- System requires location permission
- GPS tracking begins automatically
- Nearby stops are scanned continuously

### Step 4: Monitor Progress
View real-time information:
- 📍 Current location with accuracy
- 🎯 Nearest stop distance
- 📋 List of upcoming stops
- ⚠️ Alerts when approaching destination

### Step 5: End Journey
Click **"End Journey"** when you reach your destination

---

## 🧪 Testing the API

Run the included API test script:
```bash
node test-api.js
```

This will test all endpoints:
- ✓ Health check
- ✓ Get stops by transport mode
- ✓ Autocomplete search
- ✓ Nearby stops detection
- ✓ Journey statistics

---

## ⚙️ Configuration

Edit `.env` file to customize:
```env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_DEFAULT_RADIUS=500                    # Detection radius in meters
REACT_APP_LOCATION_UPDATE_INTERVAL=5000         # Update frequency in ms
REACT_APP_ALERT_TIMEOUT=30000                   # Alert display duration in ms
```

---

## 📝 Adding Your Local Stops

Edit `server/data/stops.js` to add your local transit stops:

```javascript
const stopsDatabase = {
  bus: [
    { 
      id: "B1", 
      name: "Your Stop Name", 
      lat: 40.7128,  // Your latitude
      lng: -74.006   // Your longitude
    },
    // Add more stops...
  ]
};
```

To find coordinates of your stops:
1. Go to [Google Maps](https://maps.google.com)
2. Right-click on the location
3. Copy the latitude and longitude

---

## 🐛 Troubleshooting

### "Port already in use" Error
```bash
# Windows: Kill process using port
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# OR change port in server/server.js line 8
const PORT = 3002; // Change to different port
```

### "Cannot find module" Error
Make sure you've installed dependencies:
```bash
npm install
cd server && npm install
```

### Location not working
- ✓ Grant location permission in browser
- ✓ Check browser console (F12) for errors
- ✓ Enable location services on your device
- ✓ Use HTTPS or localhost

### Stops not appearing
- ✓ Ensure backend is running on port 3001
- ✓ Check browser console for API errors
- ✓ Verify your test coordinates are in the sample data range
- ✓ Look at terminal output for server errors

### "Cannot GET /api/health"
- Make sure backend server is running
- Check the correct port is being used (default: 3001)
- Look for error messages in the backend terminal

---

## 📊 Project Structure

```
Man-Go/
├── src/                              # Frontend source code
│   ├── components/
│   │   ├── TransportSelector.jsx    # Transport mode selection
│   │   ├── JourneyInput.jsx         # Destination input
│   │   ├── AlertPanel.jsx           # Alert display
│   │   └── StatusMonitor.jsx        # Status tracking
│   ├── App.jsx                      # Main app component
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Styling
│
├── server/                           # Backend source code
│   ├── server.js                    # Express app
│   ├── utils/
│   │   └── location.js              # Location calculation logic
│   └── data/
│       └── stops.js                 # Transit stops database
│
├── package.json                     # Frontend dependencies
├── start-app.bat                    # Quick start script
├── test-api.js                      # API testing utility
├── .env                             # Configuration
└── README.md                        # Full documentation
```

---

## 🚀 Advanced Features

### Add New Transport Mode
1. Update `TransportSelector.jsx` - Add new mode to `TRANSPORT_MODES`
2. Update `stops.js` - Add stops for new mode
3. Update `location.js` - Add speed for time calculation

### Integrate Real Transit API
Replace the sample stops data with:
- **Google Maps API**
- **OpenTripPlanner**
- **Local transit authority APIs**
- **Real-time GTFS data**

### Add Sound Alerts
Add this to `AlertPanel.jsx`:
```javascript
const audio = new Audio('alert-sound.mp3');
audio.play();
```

### Database Integration
Connect to MongoDB/PostgreSQL instead of in-memory stops:
```javascript
// In server/data/stops.js
const stops = await StopsCollection.find({ transportMode });
```

---

## 📱 Mobile Usage

1. Open `http://localhost:5175` on your phone/tablet
2. Grant location permission
3. Works with any modern mobile browser
4. Responsive design adjusts to screen size

---

## 🔒 Security Notes

For production:
- ✓ Use environment variables for secrets
- ✓ Implement auth/login system
- ✓ Add input validation on backend
- ✓ Use HTTPS instead of HTTP
- ✓ Implement rate limiting
- ✓ Add error handling and logging

---

## 📞 Support & Help

### Check Logs
**Frontend errors**: Open browser DevTools (F12)
```javascript
// In browser console
console.log(localStorage) // See saved data
```

**Backend errors**: Check terminal running Node server
```
✨ Transport Alert System Backend Running...
```

### Common Issues & Solutions
| Issue | Solution |
|-------|----------|
| App won't load | Check both servers are running |
| No location access | Grant permission in browser |
| Stops not showing | Verify coordinates in stops.js |
| API errors | Run `node test-api.js` to debug |

---

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation)
- [Maps & Coordinates](https://en.wikipedia.org/wiki/Geographic_coordinate_system)

---

## 📄 License

MIT License - Free to use and modify

---

**Need more help?** Check the main [README.md](./README.md) for detailed documentation!
