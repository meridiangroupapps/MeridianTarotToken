# Meridian Tarot - Android Build Guide

## Prerequisites
- Android Studio (Arctic Fox or later)
- Java JDK 17+
- Node.js 18+

## Quick Build

### 1. Clone and install dependencies
```bash
cd frontend
yarn install
```

### 2. Build web app and sync to Android
```bash
yarn cap:build
```

### 3. Open in Android Studio
```bash
yarn cap:open
```

### 4. Build APK in Android Studio
- Wait for Gradle sync to complete
- Select `Build > Build Bundle(s) / APK(s) > Build APK(s)`
- APK will be at: `android/app/build/outputs/apk/debug/app-debug.apk`

## Available Scripts

| Command | Description |
|---------|-------------|
| `yarn build` | Build React web app |
| `yarn cap:sync` | Sync web build to Android |
| `yarn cap:open` | Open Android Studio |
| `yarn cap:build` | Build + Sync in one command |
| `yarn android` | Build + Sync + Open Android Studio |

## App Configuration

### Package Info
- **App ID**: `com.meridian.tarot`
- **App Name**: Meridian Tarot
- **Min SDK**: 22 (Android 5.1)
- **Target SDK**: 34 (Android 14)

### Files to Customize
- `capacitor.config.json` - Capacitor settings
- `android/app/src/main/res/values/colors.xml` - Theme colors
- `android/app/src/main/res/drawable/ic_launcher_foreground.xml` - App icon
- `android/app/src/main/res/drawable/splash.xml` - Splash screen

## Building Release APK

### 1. Generate keystore (first time only)
```bash
keytool -genkey -v -keystore meridian-release.keystore -alias meridian -keyalg RSA -keysize 2048 -validity 10000
```

### 2. Create `android/keystore.properties`
```properties
storePassword=your_store_password
keyPassword=your_key_password
keyAlias=meridian
storeFile=../meridian-release.keystore
```

### 3. Build signed APK
In Android Studio: `Build > Generate Signed Bundle / APK`

## Troubleshooting

### Gradle sync fails
```bash
cd android && ./gradlew clean
```

### Web assets not updating
```bash
yarn cap:build
```

### Status bar issues
Check `src/index.js` for Capacitor StatusBar initialization.

## GitHub Actions (Optional)

Create `.github/workflows/android.yml` for CI/CD builds.
