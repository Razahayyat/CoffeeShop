// app/_layout.js
import { Stack } from "expo-router";
import React from "react";
import { Provider } from "react-redux";
import store from "../components/redux/store";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Splash Screen (optional) */}
        <Stack.Screen name="SplashScreen" />

        {/* Auth Screens */}
        <Stack.Screen name="login/LoginScreen" />
        <Stack.Screen name="login/SignupScreen" />
        <Stack.Screen name="login/PasswordResetScreen" />

        {/* Main App (Tabs) */}
        <Stack.Screen name="(tabs)" />
      </Stack>
    </Provider>
  );
}
