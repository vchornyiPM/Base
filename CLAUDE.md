# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**BASE** is a portable charging-point startup prototype — a mobile app built with Expo and React Native, targeting iOS via Expo Go during development.

## Commands

```bash
# Start dev server (shows QR code for Expo Go)
npx expo start

# iOS simulator
npx expo start --ios

# Android emulator
npx expo start --android

# Type-check
npx tsc --noEmit

# Lint
npx eslint .
```

## Tech Stack

| Layer | Library |
|---|---|
| Framework | Expo ~54, React Native 0.81.5 |
| Language | TypeScript |
| Styling | NativeWind (Tailwind CSS for RN) |
| State | Zustand |
| Navigation | Expo Router (file-based, `app/` directory) |
| Animations | react-native-reanimated |
| Safe areas | react-native-safe-area-context |

## Project Structure

This project follows the **Expo Router** file-based routing convention:

```
app/                   # Routes (each file = a screen)
  _layout.tsx          # Root layout (providers, navigation shell)
  index.tsx            # Home/entry screen
  (tabs)/              # Tab group
assets/                # Images, fonts, icons
components/            # Shared UI components
hooks/                 # Custom React hooks
store/                 # Zustand state stores
constants/             # Theme tokens, config values
```

## Key Configuration Files

- `app.json` — Expo config (bundle ID, icons, iOS/Android settings, EAS project ID)
- `babel.config.js` — Must include `babel-preset-expo` and NativeWind plugin
- `tailwind.config.js` — NativeWind/Tailwind theme config
- `tsconfig.json` — Extends `expo/tsconfig.base`
- `index.ts` — Entry point: `registerRootComponent` from expo

## Expo Go / iOS Notes

- Scan the QR code from `expo start` with the **Expo Go** app on iPhone
- Both devices must be on the same Wi-Fi network, or use tunnel mode (`--tunnel`)
- The `newArchEnabled: true` flag in `app.json` enables the React Native New Architecture
- `ITSAppUsesNonExemptEncryption: false` must stay in `app.json` ios `infoPlist` to avoid App Store encryption questions

## NativeWind Setup Requirements

NativeWind v4 requires three things wired together:
1. `nativewind/babel` plugin in `babel.config.js`
2. `withNativeWind` wrapper in `metro.config.js`
3. `import './global.css'` at the app entry point (root `_layout.tsx`)

## VS Code

The workspace recommends the `expo.vscode-expo-tools` extension — it provides `app.json` schema validation and EAS build helpers.
