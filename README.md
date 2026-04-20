# Kloudius User Authentication App

A professional, high-fidelity React Native application built with Expo SDK 55. This project implements a complete authentication workflow—including login, registration, and persistent sessions—using a clean architecture and a tailored "Midnight" design system.

---

## 🛠️ Tech Stack & Architecture

- **Framework:** [Expo SDK 55](https://expo.dev/) (New Architecture ready)
- **State Management:** React Context API (Provider/Consumer pattern)
- **Navigation:** [React Navigation v7](https://reactnavigation.org/) (Native Stack)
- **Persistence:** `@react-native-async-storage/async-storage`
- **Typing:** TypeScript (Strict Mode)
- **Icons:** Lucide React Native for a modern aesthetic

---

## ✨ Features Implemented

This project fulfills all core and optional requirements specified in the assignment:

### 1. Global Authentication Context
We implemented a robust `AuthContext` that serves as the "source of truth" for the app's security state.
- **Login/Signup/Logout:** Handled through the context to keep UI components lean.
- **User State:** Stores the current user profile globally.
- **Persistence:** Integrated with AsyncStorage so users stay logged in across app restarts.

### 2. User Interfaces
The UI was built with a custom design system focused on usability and premium aesthetics.
- **Login Screen:** Features field validation (email/password format) and clear error feedback.
- **Signup Screen:** includes additional validation for name fields and password length (min 6 characters).
- **Home Screen:** A personalized dashboard displaying the user's name and email with a secure logout flow.

### 3. Smooth Navigation flow
- Utilizes an **Authentication Stack** that dynamically switches between `Auth` and `App` stacks based on the user's logged-in status.
- Prevents unauthenticated users from accessing the Home screen via hardware back buttons or deep links.

### 4. Optional & Bonus Features
- **Persistent Storage:** Sessions are saved locally using AsyncStorage.
- **Password Visibility Toggle:** An interactive eye icon allows users to toggle password masking for better accessibility.
- **Real-time Validation:** Instant feedback on field focus and input errors.

---

## 🚀 Getting Started

Follow these steps to get the project running locally.

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Expo Go](https://expo.dev/client) app installed on your physical device for testing.

### Installation
1. Clone the repository and navigate to the project directory.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the Metro Bundler:
   ```bash
   npx expo start
   ```

### Running the App
- **Physical Device:** Scan the QR code in your terminal using the Expo Go app.
- **iOS Simulator:** Press `i` in the terminal (Requires macOS and Xcode).
- **Android Emulator:** Press `a` in the terminal (Requires Android Studio).

---

## 💡 Implementation Decisions (Developer Notes)

*   **Context over Redux:** For an authentication flow of this complexity, we opted for the Native Context API. It provides a lightweight, performant solution without the overhead and boilerplate of Redux, making the code easier to maintain and read.
*   **Atomic Component Structure:** We extracted reusable UI elements (Buttons, Inputs, Cards) into `src/components/ui/`. This ensures visual consistency across the entire app and makes future UI updates trivial.
*   **Mock Database Logic:** Since this is a client-side demonstration, we built a service layer that simulates a database using AsyncStorage. This allows for realistic signup/login behavior where "registered" users are remembered locally on the device.

---

## 📸 App Demonstration

### Video Walkthrough
<video src="demo/Video_Walkthrough.mp4" width="100%" controls autoplay muted loop playsinline></video>

> [!TIP]
> If the video doesn't play automatically, you can [view it directly here](./demo/Video_Walkthrough.mp4).

| Login Screen | Signup Screen | Home Screen |
| :---: | :---: | :---: |
| ![Login](demo/Login_Screen.png) | ![Signup](demo/Signup_Screen.png) | ![Home](demo/Home_Screen.png) |

*(Note: The video above demonstrates the full authentication flow. Key screens are also shown above.)*

---

*Built with ❤️ for the Kloudius Team*
