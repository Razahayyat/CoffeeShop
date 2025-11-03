import { useColorScheme } from "@/hooks/use-color-scheme";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import "react-native-reanimated";
import { Provider } from "react-redux";
import store from "../components/redux/store"; // ✅ adjust this path if needed

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <Provider store={store}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          {/* Tab screens group */}
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

          {/* Modal screen (above tabs) */}
          <Stack.Screen
            name="modal"
            options={{
              presentation: "modal",
              title: "App Info",
            }}
          />
          <Stack.Screen name="contact" options={{ title: "Contact Us" }} />
        </Stack>
        <StatusBar />
      </ThemeProvider>
    </Provider>
  );
}
