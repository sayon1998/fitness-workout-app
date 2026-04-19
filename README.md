# 🏋️ Fitness & Home Workout Guide

A fully offline, production-ready React Native fitness app built with Expo and TypeScript. Monetized with Google AdMob.

---

## 📋 Table of Contents

1. [Project Structure](#project-structure)
2. [Prerequisites](#prerequisites)
3. [Quick Setup](#quick-setup)
4. [Running the App](#running-the-app)
5. [Google AdMob Integration](#google-admob-integration)
6. [Building for Android](#building-for-android)
7. [Publishing to Google Play Store](#publishing-to-google-play-store)
8. [Customization Guide](#customization-guide)

---

## 📂 Project Structure

```
fitness-workout-app/
├── App.tsx                          # Root component
├── app.json                         # Expo config
├── eas.json                         # EAS Build config
├── package.json
├── tsconfig.json
├── babel.config.js
│
├── assets/
│   ├── images/
│   │   └── splash.png               # Splash screen (replace with your own)
│   └── icons/
│       ├── icon.png                 # App icon 1024x1024
│       └── adaptive-icon.png        # Android adaptive icon
│
└── src/
    ├── types/index.ts               # All TypeScript types
    ├── data/workouts.ts             # All workout/exercise data
    ├── utils/
    │   ├── theme.ts                 # Colors, fonts, spacing constants
    │   ├── storage.ts               # AsyncStorage helpers
    │   └── bmi.ts                   # BMI calculation logic
    ├── context/AppContext.tsx        # Global state (Context API)
    ├── services/admob.ts            # Google AdMob integration
    ├── navigation/AppNavigator.tsx  # React Navigation setup
    ├── components/
    │   ├── WorkoutCard.tsx          # Reusable workout card
    │   └── BannerAd.tsx             # AdMob banner wrapper
    └── screens/
        ├── OnboardingScreen.tsx     # 3-slide intro
        ├── HomeScreen.tsx           # Main dashboard
        ├── WorkoutsScreen.tsx       # Workout library with search
        ├── WorkoutDetailScreen.tsx  # Exercise list + instructions
        ├── WorkoutTimerScreen.tsx   # Countdown timer
        ├── ProgressScreen.tsx       # Stats + weekly chart
        ├── FavoritesScreen.tsx      # Saved workouts
        ├── BMICalculatorScreen.tsx  # BMI tool
        ├── SettingsScreen.tsx       # Dark mode, share, rate
        ├── PremiumScreen.tsx        # Upgrade screen + rewarded ad
        └── InfoScreens.tsx          # Privacy policy + About
```

---

## ✅ Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** or **yarn**
- **Expo CLI**: `npm install -g expo-cli`
- **EAS CLI**: `npm install -g eas-cli` (for building APK/AAB)
- **Android Studio** (optional, for local emulator)
- **Expo Go** app on your Android phone (for quick testing)

---

## ⚡ Quick Setup

### Step 1 — Clone / create the project folder

```bash
cd fitness-workout-app
```

### Step 2 — Install dependencies

```bash
npm install
```

> If you hit peer dependency warnings:
> ```bash
> npm install --legacy-peer-deps
> ```

### Step 3 — Add placeholder assets

Create these placeholder files (or add your real assets):

```bash
# Create assets directories
mkdir -p assets/images assets/icons

# On macOS/Linux, create placeholder PNGs:
# Use any 1024x1024 PNG as icon.png and adaptive-icon.png
# Use any 1242x2688 PNG as splash.png
```

You can generate placeholder icons at https://icon.kitchen or use any PNG file temporarily.

---

## 🚀 Running the App

### Option A — Expo Go (fastest, no build required)

```bash
npx expo start
```

Then:
- Scan the QR code with **Expo Go** app on your Android phone
- OR press `a` to open in Android emulator (if installed)

> ⚠️ **Note:** AdMob ads will not display in Expo Go because `expo-ads-admob` requires a native build. All other features work perfectly.

### Option B — Development build (with AdMob)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build development APK
eas build --platform android --profile development
```

This creates an APK you can install directly on your device. AdMob will work here.

---

## 💰 Google AdMob Integration

### Current Setup (Test IDs)

The app uses **Google's official test Ad Unit IDs** which are safe for development:

| Ad Type | Test ID |
|---------|---------|
| Banner | `ca-app-pub-3940256099942544/6300978111` |
| Interstitial | `ca-app-pub-3940256099942544/1033173712` |
| Rewarded | `ca-app-pub-3940256099942544/5224354917` |

These are in `src/services/admob.ts`.

### Switching to Real Ad IDs

1. Go to [Google AdMob](https://admob.google.com) and create your account
2. Create a new Android app
3. Create 3 ad units: Banner, Interstitial, Rewarded
4. Replace IDs in `src/services/admob.ts`:

```typescript
export const AD_UNIT_IDS = {
  BANNER: 'ca-app-pub-YOUR_ID/YOUR_BANNER_ID',
  INTERSTITIAL: 'ca-app-pub-YOUR_ID/YOUR_INTERSTITIAL_ID',
  REWARDED: 'ca-app-pub-YOUR_ID/YOUR_REWARDED_ID',
  APP_ID: 'ca-app-pub-YOUR_APP_ID',
};
```

5. Update `app.json` with your real App ID:

```json
{
  "expo": {
    "plugins": [
      ["expo-ads-admob", {
        "androidAppId": "ca-app-pub-YOUR_APP_ID~YOUR_APP_ID"
      }]
    ]
  }
}
```

---

## 🏗️ Building for Android

### Method 1 — EAS Build (Recommended, cloud-based)

```bash
# Install and login
npm install -g eas-cli
eas login

# Configure your project (first time only)
eas build:configure

# Build a test APK
eas build --platform android --profile preview

# Build production AAB (for Play Store)
eas build --platform android --profile production
```

The build will upload to Expo's cloud servers and you'll get a download link when complete (~5-10 minutes).

### Method 2 — Local Build

```bash
# Install expo-dev-client
npx expo install expo-dev-client

# Prebuild native code
npx expo prebuild --platform android

# Build with Gradle
cd android && ./gradlew assembleRelease
```

### Signing the APK/AAB

For Play Store submission, you need a signed AAB:

```bash
# Generate a keystore (do this once, keep it safe!)
keytool -genkeypair \
  -v \
  -keystore fitness-release.keystore \
  -alias fitness-key \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000

# With EAS, add to eas.json:
{
  "build": {
    "production": {
      "android": {
        "buildType": "app-bundle",
        "credentialsSource": "local"
      }
    }
  }
}
```

Or let EAS manage your keystore automatically (recommended).

---

## 📱 Publishing to Google Play Store

### Step 1 — Create Play Console Account
- Go to [Google Play Console](https://play.google.com/console)
- Pay the one-time $25 registration fee

### Step 2 — Create Your App
- Click "Create app"
- Fill in: App name, Default language, App or Game, Free or Paid
- App name: **Fitness & Home Workout Guide**
- Package: **com.sayon.fitnessworkout**

### Step 3 — Complete Store Listing
- **Short description** (80 chars): "50+ offline workouts, BMI calculator, progress tracker. No internet needed!"
- **Full description** (4000 chars): Detailed description of features
- **Screenshots**: At least 2 phone screenshots (1080x1920 recommended)
- **Feature graphic**: 1024x500 banner image
- **Icon**: 512x512 PNG (high-res icon)

### Step 4 — Content Rating
- Complete the content rating questionnaire
- This app: No violence, no ads to children → will get E (Everyone) rating

### Step 5 — Upload AAB
```bash
eas build --platform android --profile production
```
Download the .aab file and upload to Play Console → Release → Internal testing

### Step 6 — Privacy Policy
You MUST have a privacy policy URL. Options:
- Host the privacy policy text on a free service like [GitHub Pages](https://pages.github.com)
- Use [privacypolicygenerator.info](https://www.privacypolicygenerator.info)

### Step 7 — Submit for Review
- Start with **Internal Testing** → share with 5 testers
- Then **Closed Testing** (Alpha)
- Then **Open Testing** (Beta)  
- Finally **Production**

Play Store review typically takes 1–3 business days for new apps.

---

## 🎨 Customization Guide

### Adding New Workouts

Edit `src/data/workouts.ts`:

```typescript
{
  id: 'my_workout_1',
  name: 'My Custom Workout',
  category: 'Chest',  // Must match WorkoutCategory type
  description: 'Description here',
  duration: 25,       // minutes
  difficulty: 'Beginner',
  calories: 200,
  emoji: '🔥',
  exercises: [
    {
      id: 'ex_unique_id',
      name: 'Exercise Name',
      category: 'Chest',
      description: 'Exercise description',
      reps: 12,         // OR duration in seconds
      sets: 3,
      restTime: 60,     // seconds
      difficulty: 'Beginner',
      muscleGroups: ['Chest', 'Triceps'],
      emoji: '💪',
      instructions: [
        'Step 1',
        'Step 2',
        'Step 3',
      ],
    },
  ],
}
```

### Changing Colors

Edit `src/utils/theme.ts`:

```typescript
export const COLORS = {
  primary: '#00D4AA',    // Main brand color
  bgDark: '#0A1628',     // Background
  // ...
};
```

### Changing App Package Name

1. Update `app.json`:
```json
"android": {
  "package": "com.yourname.yourapp"
}
```

2. Update `src/services/admob.ts` with your AdMob IDs.

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| `expo-ads-admob` crash | Normal in Expo Go — needs native build |
| Metro bundler error | `npx expo start --clear` |
| Build fails | `npm install --legacy-peer-deps` |
| AsyncStorage warning | Already using `@react-native-async-storage/async-storage` |
| Navigation types error | Ensure all screen params match `RootStackParamList` |

---

## 📊 App Features Summary

| Feature | Status |
|---------|--------|
| Onboarding (3 slides) | ✅ |
| Home Dashboard | ✅ |
| Workout Library (7 categories) | ✅ |
| Exercise Detail + Instructions | ✅ |
| Workout Timer (start/pause/reset) | ✅ |
| BMI Calculator (metric + imperial) | ✅ |
| Progress Tracker + Weekly Chart | ✅ |
| Favorites (local) | ✅ |
| Settings (dark mode, share, rate) | ✅ |
| Privacy Policy + About | ✅ |
| Premium Screen + Rewarded Ad | ✅ |
| AdMob Banner | ✅ |
| AdMob Interstitial | ✅ |
| AdMob Rewarded | ✅ |
| Offline Support | ✅ |
| Dark Mode | ✅ |
| TypeScript | ✅ |

---

## 📝 License

MIT License. Free to use and modify for personal or commercial projects.
