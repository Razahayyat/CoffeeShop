import icedCoffeeImg from "@/assets/images/iced.jpg";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

const LoginScreen = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



  return (
    <ImageBackground source={icedCoffeeImg} style={styles.image} resizeMode="cover">
      <LinearGradient colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)']} style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.inner}
        >
          <Text style={styles.title}>Welcome Back</Text>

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

  <TouchableOpacity
  onPress={() => router.push("/(tabs)/menu")}
  style={styles.loginButton} // new style
>
  <Text style={styles.loginButtonText}>Login</Text>
</TouchableOpacity>


          <TouchableOpacity onPress={() => router.push("/login/SignupScreen")}>
            <Text style={styles.footerText}>
              New Customer click on{' '}
              <Text style={[styles.link, { color: '#FFD700', textDecorationLine: 'underline' }]}>
                Sign up now
              </Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push("/login/PasswordResetScreen")}>
            <Text
              style={[styles.link, { marginTop: 10, color: '#FFD700', textDecorationLine: 'underline' }]}
            >
              Forgot your password?
            </Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </LinearGradient>
    </ImageBackground>
  );
};

export default LoginScreen;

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
  footerText: { color: '#fff', textAlign: 'center', marginTop: 10 },
  link: { fontWeight: 'bold' },
  linkText: { color: "#fff", marginTop: 10 },
    loginButton: {
    backgroundColor: '#FFD700', // gold color
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  loginButtonText: {
    color: '#000', // black text on gold
    fontWeight: 'bold',
    fontSize: 16,
  },
});
