# Santhon AI - Setup Instructions

## Overview
Santhon AI is a health and wellness travel app with real-time air quality monitoring, AI-powered health chat, and travel health assistance.

## Features
- **Home**: Real-time air quality monitoring using WAQI API
- **Wellness**: Travel health assistant with environmental analysis
- **Community**: Connect with other travelers (Coming Soon)
- **Chat**: AI-powered health assistant using OpenAI
- **Explore**: Discover health insights (Coming Soon)

## Installation

### 1. Install Dependencies
```bash
cd santhon-ai
npm install
```

### 2. Environment Variables
The `.env` file is already configured with:
- `WAQI_API_TOKEN`: Air quality data API
- `WAQI_API_BASE_URL`: WAQI API endpoint
- `EXPO_PUBLIC_OPENAI_API_KEY`: OpenAI API for chat and health analysis

### 3. Install Additional Packages
```bash
npx expo install @react-navigation/bottom-tabs expo-location
```

### 4. Run the App
```bash
npm start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your phone

## App Structure

```
santhon-ai/
├── src/
│   ├── screens/
│   │   ├── MainHomeScreen.tsx      # Home with AQI
│   │   ├── ChatScreen.tsx          # AI Chat
│   │   ├── WellnessScreen.tsx      # Travel Assistant
│   │   ├── CommunityScreen.tsx     # Community (placeholder)
│   │   └── ExploreScreen.tsx       # Explore (placeholder)
│   ├── services/
│   │   ├── waqi.ts                 # Air quality API
│   │   ├── location.ts             # Location services
│   │   └── openai.ts               # OpenAI integration
│   ├── stores/
│   │   ├── tripStore.ts
│   │   ├── healthStore.ts
│   │   └── recommendationStore.ts
│   └── types/
│       └── index.ts
└── App.tsx                          # Main app with tabs

```

## API Keys

### WAQI API (Air Quality)
- Already configured in `.env`
- Free tier: 1000 requests/day
- Get your own key at: https://aqicn.org/data-platform/token/

### OpenAI API
- Already configured in `.env`
- Used for:
  - Health chat assistant
  - Travel health risk analysis
  - Product recommendations
- Get your key at: https://platform.openai.com/api-keys

## Permissions

The app requires:
- **Location Permission**: To get current location for air quality data
- **Internet**: To fetch air quality and AI responses

## Features in Detail

### Home Screen
- Shows current location
- Real-time AQI (Air Quality Index)
- Health recommendations based on air quality
- Detailed pollutant information (PM2.5, PM10, O3, NO2, etc.)

### Chat Screen
- AI-powered health assistant
- Ask questions about health, wellness, travel
- Powered by OpenAI GPT-4

### Wellness Screen
- Travel health assistant
- Compare environmental conditions between cities
- AI-predicted health risks
- Local product recommendations

## Troubleshooting

### Location not working
- Make sure location permissions are granted
- Check that location services are enabled on your device

### API errors
- Verify API keys in `.env` file
- Check internet connection
- WAQI API has rate limits (1000 requests/day)

### Build errors
```bash
# Clear cache
npm start -- --clear

# Reinstall dependencies
rm -rf node_modules
npm install
```

## Next Steps

1. Test the app on your device
2. Customize the UI colors and styling
3. Add more features to Community and Explore tabs
4. Implement user authentication
5. Add offline support
