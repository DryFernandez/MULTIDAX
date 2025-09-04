# MULTIDAX - Multi-Purpose Utility App

A comprehensive React Native application built with Expo that combines multiple utility tools and features into one powerful app.

## 🚀 Features

### 📱 Core Screens
- **Dashboard** - Main overview and navigation hub
- **Portfolio** - Investment and portfolio tracking
- **Settings** - App configuration and preferences

### 🛠️ Utility Tools
- **Measurement Converter** - Convert between different units (length, weight, temperature, volume, area, speed, energy)
- **Digital Ruler** - Measure objects with ruler, protractor, and measurement modes
- **Drawing Screen** - Full-featured drawing/painting tool with color palette and brush options
- **QR Scanner** - Scan QR codes and barcodes (mobile only)
- **Calculator** - Standard and scientific calculator functions
- **Notepad** - Text editing and note-taking

### 🌐 Connected Features
- **Weather** - Real-time weather information
- **Translator** - Text translation services
- **Audio Recorder** - Voice recording functionality

### 📅 Productivity
- **Calendar** - Date management and scheduling
- **Tasks** - Task management and to-do lists
- **Clock** - Time utilities and alarms

## 🛠️ Tech Stack

- **Framework**: React Native with Expo (~53.0.22)
- **Navigation**: React Navigation v7 with Drawer Navigator
- **Styling**: TailwindCSS via NativeWind
- **State Management**: React Hooks (useState, useEffect)
- **Authentication**: Custom AuthService with AsyncStorage
- **Platform Support**: iOS, Android, and Web

## 📦 Key Dependencies

```json
{
  "@react-navigation/drawer": "^7.5.8",
  "@react-navigation/native": "^7.0.15",
  "@react-navigation/stack": "^7.1.1",
  "expo": "~53.0.22",
  "expo-barcode-scanner": "~15.0.1",
  "expo-camera": "~16.0.10",
  "nativewind": "^4.1.23",
  "react-native-safe-area-context": "4.14.0"
}
```

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd MULTIDAX
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npx expo start
```

### Platform-Specific Commands

- **Web**: `npm run web`
- **iOS**: `npx expo start --ios`
- **Android**: `npx expo start --android`

## 📱 Platform Compatibility

### Web
- Full functionality except camera-dependent features
- QR Scanner shows appropriate fallback message
- All measurement and drawing tools work perfectly

### Mobile (iOS/Android)
- Complete functionality including camera features
- QR/Barcode scanning with live camera preview
- Platform-optimized UI components

## 🎨 UI/UX Features

- **Custom Drawer Navigation** - Intuitive side menu with 15+ screens
- **Responsive Design** - Adapts to different screen sizes
- **Platform-Safe Implementation** - Graceful fallbacks for unsupported features
- **Modern Styling** - Clean, professional interface with TailwindCSS
- **SafeArea Support** - Proper handling of device notches and status bars

## 🔧 Architecture

### Navigation Structure
```
App.js (Root Navigator)
├── AuthStack (Login/Register)
│   ├── LoginScreen
│   └── RegisterScreen
└── MainDrawer (15 Utility Screens)
    ├── DashboardScreen
    ├── MeasurementScreen
    ├── DrawingScreen
    ├── DigitalRulerScreen
    └── ... (and more)
```

### Component Organization
```
components/
├── CustomButton.js      # Reusable button component
├── CustomInput.js       # Form input component
└── CustomDrawerContent.js # Navigation drawer

screens/
├── [15 different screens] # Each feature as separate screen

services/
└── AuthService.js       # Authentication logic
```

## 🔒 Authentication

- Local authentication system using AsyncStorage
- User registration and login functionality
- Persistent session management
- Secure logout with state cleanup

## 🎯 Key Features Deep Dive

### Measurement Screen
- **7 Categories**: Length, Weight, Temperature, Volume, Area, Speed, Energy
- **Real-time Conversion**: Instant results as you type
- **Multiple Units**: Comprehensive unit support for each category

### Drawing Screen
- **Full Touch Support**: PanResponder-based drawing
- **Color Palette**: Multiple color options
- **Brush Tools**: Different brush sizes and styles
- **Undo/Clear**: Complete drawing session management

### Digital Ruler
- **Three Modes**: Measure, Ruler, Protractor
- **Touch Interaction**: Drag to measure distances and angles
- **Unit Conversion**: Multiple measurement units
- **Visual Feedback**: Real-time measurement display

## 🚧 Future Enhancements

- [ ] Cloud sync for user data
- [ ] Advanced calculator functions
- [ ] Weather location services
- [ ] Voice-to-text in notepad
- [ ] Calendar event notifications
- [ ] Task priority management
- [ ] Drawing export functionality

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Built with ❤️ using React Native and Expo

---

**MULTIDAX** - Multiple utilities, one powerful app! 🚀
