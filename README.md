# 🌍 Santhon AI - Your Intelligent Health Companion

> Real-time air quality monitoring, AI-powered health predictions, and personalized product recommendations for travelers and health-conscious individuals worldwide.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](your-demo-url)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React Native](https://img.shields.io/badge/React%20Native-0.81-blue)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)

## 📱 Overview

Santhon AI is a comprehensive health intelligence platform that combines real-time environmental data with artificial intelligence to help people stay healthy wherever they go. Whether you're traveling to a new city or just want to know about your local air quality, Santhon AI provides actionable insights and personalized recommendations.

### ✨ Key Features

- 🏠 **Real-Time Air Quality Monitoring** - Live AQI data from thousands of cities worldwide
- 💚 **Location-Based Product Recommendations** - AI suggests health products at nearby stores
- ✈️ **Travel Health Assistant** - Compare environmental conditions between cities
- 💬 **AI Health Chat** - Personal health assistant powered by GPT-4
- 🗺️ **Interactive Air Quality Map** - Explore and compare air quality globally
- 🎨 **Beautiful UI** - Smooth animations and intuitive design

## 🎥 Demo

**[Watch Demo Video](your-video-url)** | **[Try Live App](your-demo-url)**

![App Screenshots](screenshots/demo.gif)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/santhon-ai.git
cd santhon-ai

# Install dependencies
npm install

# Install additional packages
npx expo install react-native-web react-dom @expo/metro-runtime
npx expo install expo-location react-native-maps

# Start the app
npm start
```

### Environment Variables

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_WAQI_API_TOKEN=your_waqi_token
EXPO_PUBLIC_WAQI_API_BASE_URL=https://api.waqi.info
EXPO_PUBLIC_OPENAI_API_KEY=your_openai_key
```

Get your API keys:
- **WAQI API**: [https://aqicn.org/data-platform/token/](https://aqicn.org/data-platform/token/)
- **OpenAI API**: [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### Run the App

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## 📖 Features in Detail

### 🏠 Home - Real-Time Air Quality

- Automatically detects your current location
- Shows real-time AQI (Air Quality Index)
- Displays temperature, humidity, and pollutant levels
- Provides personalized health recommendations
- Pull-to-refresh for latest data

### 💚 Wellness Hub

#### Local Health Products
- Analyzes current location and weather conditions
- AI-powered product recommendations
- Shows nearby stores with distances
- Specific products available at each store
- Explains why you need each product

#### Travel Health Assistant
- Compare environmental conditions between cities
- AI predicts potential health issues
- Recommends products for your destination
- Helps you prepare before traveling

### 💬 Chat - AI Health Assistant

- Powered by OpenAI GPT-4
- Ask any health-related questions
- Get instant, personalized advice
- Conversational interface
- Remembers context within session

### 🗺️ Explore - Interactive Map

- Search for any city worldwide
- Color-coded air quality markers
- Tap locations to check AQI
- Get instant recommendations for any location
- Compare multiple cities visually

## 🛠️ Technology Stack

### Frontend
- **React Native** - Cross-platform mobile framework
- **Expo** - Development and build platform
- **TypeScript** - Type-safe JavaScript
- **React Navigation** - Navigation library
- **Zustand** - State management

### APIs & Services
- **WAQI API** - Real-time air quality data
- **OpenAI GPT-4** - AI-powered predictions and chat
- **Expo Location** - GPS and geocoding
- **React Native Maps** - Interactive mapping

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Static type checking

## 📂 Project Structure

```
santhon-ai/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── HealthRiskCard.tsx
│   │   ├── ProductCard.tsx
│   │   └── TripInput.tsx
│   ├── screens/            # App screens
│   │   ├── MainHomeScreen.tsx
│   │   ├── WellnessScreen.tsx
│   │   ├── ChatScreen.tsx
│   │   ├── MapScreen.tsx
│   │   ├── LocalRecommendationsScreen.tsx
│   │   └── SplashScreen.tsx
│   ├── services/           # API integrations
│   │   ├── waqi.ts        # Air quality API
│   │   ├── openai.ts      # OpenAI integration
│   │   ├── location.ts    # Location services
│   │   ├── weather.ts     # Weather data
│   │   └── nearbyStores.ts # Store locations
│   ├── stores/            # State management
│   │   ├── tripStore.ts
│   │   ├── healthStore.ts
│   │   └── recommendationStore.ts
│   └── types/             # TypeScript types
│       └── index.ts
├── App.tsx                # Main app component
├── app.json              # Expo configuration
├── package.json          # Dependencies
└── tsconfig.json         # TypeScript config
```

## 🎨 Screenshots

<table>
  <tr>
    <td><img src="screenshots/home.png" width="200"/><br/>Home Screen</td>
    <td><img src="screenshots/wellness.png" width="200"/><br/>Wellness Hub</td>
    <td><img src="screenshots/chat.png" width="200"/><br/>AI Chat</td>
    <td><img src="screenshots/map.png" width="200"/><br/>Air Quality Map</td>
  </tr>
</table>

## 🚢 Deployment

### Deploy to Vercel (Web)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

Add environment variables in Vercel Dashboard → Settings → Environment Variables.

### Build Mobile Apps

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## 📚 Documentation

- [Features Overview](FEATURES.md) - Complete feature list
- [Deployment Guide](DEPLOYMENT.md) - How to deploy
- [Setup Instructions](SETUP.md) - Detailed setup
- [Troubleshooting](TROUBLESHOOTING.md) - Common issues
- [Map Feature](MAP_FEATURE.md) - Interactive map docs
- [Location Recommendations](LOCATION_BASED_RECOMMENDATIONS.md) - Smart recommendations
- [Presentation Script](SUBMISSION_VIDEO_TRANSCRIPT.md) - Video transcript

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Your Name** - [GitHub](https://github.com/your-username) | [LinkedIn](https://linkedin.com/in/your-profile)

## 🙏 Acknowledgments

- [WAQI](https://aqicn.org/) for air quality data
- [OpenAI](https://openai.com/) for GPT-4 API
- [Expo](https://expo.dev/) for the amazing development platform
- [React Native](https://reactnative.dev/) community

## 📞 Contact

- **Email**: your.email@example.com
- **Twitter**: [@yourhandle](https://twitter.com/yourhandle)
- **Website**: [your-website.com](https://your-website.com)

## 🌟 Star History

If you find this project useful, please consider giving it a star ⭐

## 📊 Project Stats

- **Lines of Code**: ~5,000+
- **Components**: 15+
- **Screens**: 8
- **API Integrations**: 3 (WAQI, OpenAI, Expo Location)
- **Supported Platforms**: iOS, Android, Web

## 🎯 Roadmap

### Phase 1 (Current)
- [x] Real-time air quality monitoring
- [x] AI-powered health predictions
- [x] Location-based recommendations
- [x] Interactive map
- [x] AI chat assistant

### Phase 2 (Next)
- [ ] Weather forecasts
- [ ] Push notifications for air quality alerts
- [ ] User accounts and profiles
- [ ] Save favorite locations
- [ ] Offline mode

### Phase 3 (Future)
- [ ] Community features
- [ ] Health tracking integration
- [ ] Multi-language support
- [ ] Premium features
- [ ] Mobile app store release

## 🐛 Known Issues

- Maps may not work on web (uses web-compatible fallback)
- Location permission required for full functionality
- OpenAI API costs apply for chat and recommendations

See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for solutions.

## 💡 Use Cases

- **Travelers**: Check air quality before trips, get product recommendations
- **Health-conscious individuals**: Monitor daily air quality
- **Parents**: Keep children safe from pollution
- **Athletes**: Plan outdoor activities based on air quality
- **People with respiratory conditions**: Avoid unhealthy environments

## 🔐 Privacy & Security

- Location data is used only for air quality lookup
- No personal data is stored on servers
- All API calls are direct (no backend)
- Environment variables for sensitive keys
- HTTPS for all network requests

## 🎓 Learning Resources

Built this project and want to learn more?

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Expo Docs](https://docs.expo.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [WAQI API Docs](https://aqicn.org/api/)

---

<p align="center">
  Made with ❤️ for healthier living
</p>

<p align="center">
  <a href="your-demo-url">Try Live Demo</a> •
  <a href="your-video-url">Watch Video</a> •
  <a href="https://github.com/your-username/santhon-ai/issues">Report Bug</a> •
  <a href="https://github.com/your-username/santhon-ai/issues">Request Feature</a>
</p>
