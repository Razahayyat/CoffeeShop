import icedCoffeeImg from "@/assets/images/iced.jpg";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router"; // <-- Import useRouter
import { useState } from "react";
import { ImageBackground, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";

const PasswordResetScreen = () => {
  const router = useRouter(); // Initialize router
  const [email, setEmail] = useState("");

  const handleReset = () => {
    console.log("Reset password for:", email);
    // Here you can trigger your password reset API
  };

  return (
    <ImageBackground source={icedCoffeeImg} style={styles.image} resizeMode="cover">
      <LinearGradient colors={['rgba(0,0,0,0.3)','rgba(0,0,0,0.7)']} style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.inner}
        >
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.subtitle}>Enter your email to receive reset instructions</Text>

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#ddd"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <TouchableOpacity onPress={handleReset} style={styles.button}>
            <Text style={styles.buttonText}>Send Reset Link</Text>
          </TouchableOpacity>

          {/* Back to Login */}
          <TouchableOpacity onPress={() => router.push("/login/LoginScreen")}>
            <Text style={styles.linkText}>Back to Login</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </LinearGradient>
    </ImageBackground>
  );
};

export default PasswordResetScreen;

const styles = StyleSheet.create({
  image: { flex: 1 },
  overlay: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  inner: { width: "100%", alignItems: "center" },
  title: { fontSize: 36, color: "#fff", fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "#fff", textAlign: "center", marginBottom: 30 },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    color: "#fff",
  },
  button: {
    width: "100%",
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: { color: "#f12711", fontSize: 18, fontWeight: "bold" },
  linkText: { color: "#FFD700", marginTop: 10, textDecorationLine: "underline" },
});
