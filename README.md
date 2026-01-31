# React Native Offline-First Todo App

A robust, secure, and offline-first Task Management application built with React Native CLI.

## 🚀 Features

### 1. Offline-First Architecture 💾

- **Engine:** [WatermelonDB](https://github.com/Nozbe/WatermelonDB) (SQLite based).
- **Behavior:** All data is persisted locally immediately. The UI is powered by the local database to ensure zero-latency interactions.
- **Sync:** Bidirectional synchronization logic is implemented in the store, supporting both PUSH (local to server) and PULL (server to local/hydration).

### 2. State Management ⚡

- **Library:** [Zustand](https://github.com/pmndrs/zustand).
- **Pattern:** The store handles business logic and acts as the bridge between the UI and the Database. It manages the lifecycle of database subscriptions and triggers synchronization.

### 3. Hydration & Synchronization 🔄

- **Hydration (Pull):** The `hydrateTodos` function fetches data from the backend and performs batch updates to the local database using WatermelonDB's `database.batch` for maximum performance.
- **On-the-Spot Sync (Push):** Local mutations (Add/Update/Delete) trigger a background synchronization check.
- **Auto-Sync Triggers:**
  - **App Foreground:** Automatically syncs when the app is opened or resumed from the background using `AppState`.
  - **Pull-to-Refresh:** Manual synchronization trigger available in the Dashboard.

## 🔒 Security (Jailbreak & Root Detection)

To ensure data integrity and prevent unauthorized access on compromised devices, the app includes a dedicated security layer:

- **Detection Engine:** Leverages `jail-monkey` to perform real-time checks for:
  - Root access (Android) or Jailbreak (iOS).
  - Use of Mock Locations.
  - Identification of typical "Compromised" environment flags.
- **Security Block Screen:**
  - If the device is detected as compromised, the app's `RootContainer` replaces the `DashboardScreen` with a `SecurityBlockScreen`.
  - This is enforced at the highest level of the component tree, effectively locking the app and preventing any database interactions or API calls.

## 🛡️ Error Handling & Crash Resilience

The application is designed to handle failures gracefully without disrupting the user experience:

- **Global Exception Handling:**
  - Integrated `react-native-exception-handler` to catch both **JavaScript-level** exceptions and **Native-level** crashes.
  - JS errors are intercepted before they reach the Red Box (development) or a silent crash (production).
- **React Error Boundary:**
  - A custom `ErrorBoundary` component wraps the entire application. It catches rendering errors, lifecycle method errors, and constructor errors in children components.
- **Graceful Recovery (Crash Screen):**
  - Instead of a generic OS "App has stopped" dialog, the user is presented with a branded `CrashScreen`.
  - **Restart Logic:** Users can trigger an app restart directly from this screen using `react-native-restart`, ensuring they can recover from temporary glitches without manually force-closing the app.
- **Silent Logging:** Errors are logged to the console (or can be integrated with Sentry/Bugsnag) for developer diagnostics.

## 🛠️ Tech Stack

- **Framework:** React Native CLI (TypeScript)
- **Database:** WatermelonDB (SQLite)
- **State:** Zustand
- **Network:** Axios + react-native-community/netinfo
- **UI:** React Native Paper (Material Design 3)
- **Security:** jail-monkey
- **Utils:** react-native-restart, react-native-exception-handler
- **Config:** react-native-config

## 📂 API Service Layer

The API layer is separated into specialized modules:

- `src/services/api.ts`: Axios instance configuration with environment variables.
- `src/services/endpoints.ts`: Centralized API endpoint constants.
- `src/services/todoService.ts`: Specialized service for Todo-related network requests.

## 🌐 Backend Requirements (BE Integration)

The app currently uses a placeholder configuration for the API. To fully enable synchronization, the following BE implementations are required:

1. **Endpoints:**
   - `GET /todos`: Should return an array of todo items.
   - `POST /todos/sync`: Should accept an array of unsynced local todos and return the confirmed/processed items.
2. **Data Structure:**
   - The server must provide an `updatedAt` (Unix timestamp) field for each record to handle conflict resolution during hydration.
   - `isCompleted` maps to boolean status.
3. **Conflict Resolution:** "Server Wins" strategy based on `updatedAt`.

## 🏃‍♂️ How to Run

1. `yarn install`
2. `npx patch-package` (Applied automatically)
3. `cd ios && pod install` (iOS only)
4. `yarn android` or `yarn ios`

---
