import icedCoffeeImg from "@/assets/images/iced.jpg";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router"; // <-- useRouter hook
import { useState } from "react";
import { ImageBackground, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";

const SignupScreen = () => {
  const router = useRouter(); // initialize router
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    console.log("Signing up:", name, email, password);
    // After successful signup, navigate to main app tabs:
    // router.replace("/(tabs)/index");
  };

  return (
    <ImageBackground source={icedCoffeeImg} style={styles.image} resizeMode="cover">
      <LinearGradient colors={['rgba(0,0,0,0.3)','rgba(0,0,0,0.7)']} style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.inner}
        >
          <Text style={styles.title}>Create Account</Text>

          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor="#ddd"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#ddd"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#ddd"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity onPress={handleSignup} style={styles.button}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>

          {/* Back to Login */}
          <TouchableOpacity onPress={() => router.push("/login/LoginScreen")}>
            <Text style={styles.linkText}>Already have an account? Login</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </LinearGradient>
    </ImageBackground>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  image: { flex: 1 },
  overlay: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  inner: { width: "100%", alignItems: "center" },
  title: { fontSize: 36, color: "#fff", fontWeight: "bold", marginBottom: 40 },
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
