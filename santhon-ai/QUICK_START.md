# Quick Start Guide

## 🚀 Run the App (3 Steps)

### 1. Install Dependencies
```bash
cd santhon-ai
npm install
```

### 2. Start the App
```bash
npm start
```

### 3. Open on Device
- **iOS**: Press `i` or scan QR with Camera app
- **Android**: Press `a` or scan QR with Expo Go app
- **Web**: Press `w` (limited functionality)

## 📱 Test the Features

### Test Home Screen (AQI)
1. Allow location permission when prompted
2. See your current location's air quality
3. Pull down to refresh data

### Test Chat
1. Tap "Chat" tab at bottom
2. Type: "What are the health benefits of exercise?"
3. Get AI response

### Test Travel Assistant
1. Tap "Wellness" tab
2. Enter:
   - Origin: "New York"
   - Destination: "Denver"
   - Select dates
3. Tap "Analyze Health Risks"
4. View environmental comparison
5. See AI-predicted health risks
6. Tap "View Product Recommendations"

## 🔑 API Keys (Already Configured)

Your `.env` file has:
- ✅ WAQI API Token (air quality data)
- ✅ OpenAI API Key (AI chat & analysis)

## ⚠️ Troubleshooting

**Location not working?**
- Grant location permission in device settings
- Make sure GPS is enabled

**API errors?**
- Check internet connection
- Verify API keys in `.env` file

**Build errors?**
```bash
npm start -- --clear
```

## 📖 More Info

- See `SETUP.md` for detailed setup
- See `FEATURES.md` for complete feature list
- See `.env` for API configuration

## 🎯 What to Try

1. **Check your local air quality** on Home tab
2. **Ask health questions** in Chat tab
3. **Plan a trip** in Wellness tab
4. **Explore** Community and Explore tabs (coming soon)

Enjoy! 🎉
