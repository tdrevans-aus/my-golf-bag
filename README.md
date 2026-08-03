# My Golf Bag

A simple mobile app to track the clubs in your golf bag, with average distances and personal bests. Built with Expo (React Native) for Android and iPhone.

## What it does (v1)

- Lists all clubs in your bag with **Avg** and **PB** distances
- Add, edit, and delete clubs
- Switch between **yards** and **metres** (converts saved values)
- Data stored locally on your phone — no account needed

## Prerequisites

- [Node.js LTS](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [Expo Go](https://expo.dev/go) on your phone (free, for testing)

## Run on your phone (easiest way to test)

1. Open a terminal in this folder
2. Start the dev server:

   ```bash
   npm start
   ```

3. Scan the QR code with **Expo Go** (Android: in-app camera; iPhone: Camera app)
4. The app loads on your phone over your local Wi‑Fi

## Run in the browser (optional)

```bash
npm run web
```

## Project layout

```
app/           Screens (like web pages)
  index.tsx    My Bag list
  club/[id].tsx  Add / edit a club
  settings.tsx Unit preference
lib/           Data & logic
  storage.ts   Save/load from phone storage
  BagContext.tsx  Shared app state
```

## Deploying to app stores (later)

- **Android:** Google Play Developer account (~$25 one-time) + [EAS Build](https://docs.expo.dev/build/introduction/)
- **iPhone:** Apple Developer account (~$99/year) + EAS Build (works from Windows)

## Tech stack

- [Expo](https://expo.dev/) + [Expo Router](https://docs.expo.dev/router/introduction/)
- TypeScript
- AsyncStorage (local persistence)
