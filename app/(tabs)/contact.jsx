// Importing LinearGradient for gradient button background
// (Run: expo install expo-linear-gradient)
import { LinearGradient } from "expo-linear-gradient";

// Importing React and useState hook for managing form data
import React, { useState } from "react";

// Importing React Native components for UI and interactions
import {
  Alert, // for showing alerts
  ImageBackground, // to show an image banner at the top
  Linking, // to open phone or email apps
  ScrollView, // for scrollable layout
  StyleSheet,
  Text,
  TextInput, // for user input fields
  TouchableOpacity, // for button press effects
  View,
} from "react-native";

// Main Contact Screen component
const ContactScreen = () => {
  // useState hooks to store user input values
  const [name, setName] = useState("");     
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Function to handle message sending
  const handleSend = () => {
    // Validation: check if all fields are filled
    if (!name || !email || !message) {
      Alert.alert("Error", "Please fill all fields.");
      return;
    }

    // If all fields are filled, show success alert
    Alert.alert("✅ Message Sent", `Thank you ${name}, we will contact you soon!`);

    // Clear form after sending
    setName("");
    setEmail("");
    setMessage("");
  };

  // Opens phone dialer with given number
  const handleCall = () => {
    Linking.openURL("tel:+923001234567");
  };

  // Opens default email app with pre-filled address
  const handleEmail = () => {
    Linking.openURL("mailto:support@example.com");
  };

  return (
    // ScrollView allows the whole screen to scroll if content is long
    <ScrollView contentContainerStyle={styles.container}>
      
      {/* 🖼️ Header Banner with background image */}
      <ImageBackground
        source={require("@/assets/images/coffee-i.png")} // banner image
        style={styles.headerImage}
        imageStyle={{ borderRadius: 15 }} // rounded edges for image
      >
        {/* Overlay with semi-transparent black layer for text visibility */}
        <View style={styles.overlay}>
          <Text style={styles.header}>Contact Us</Text>
          <Text style={styles.subHeader}>
            We’d love to hear from you anytime!
          </Text>
        </View>
      </ImageBackground>

      {/* 📞 Contact Information Section */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>📞 Phone</Text>
        {/* Touchable makes phone number clickable */}
        <TouchableOpacity onPress={handleCall}>
          <Text style={[styles.infoText, { color: "#007AFF" }]}>
            +92 300 1234567
          </Text>
        </TouchableOpacity>

        <Text style={styles.infoTitle}>📧 Email</Text>
        {/* Opens email app when pressed */}
        <TouchableOpacity onPress={handleEmail}>
          <Text style={[styles.infoText, { color: "#007AFF" }]}>
            support@example.com
          </Text>
        </TouchableOpacity>

        <Text style={styles.infoTitle}>📍 Address</Text>
        <Text style={styles.infoText}>123 Main Street, Lahore, Pakistan</Text>
      </View>

      {/* ✉️ Contact Form Section */}
      <Text style={styles.formHeader}>Send us a Message</Text>

      {/* Input fields for name, email, and message */}
      <TextInput
        style={styles.input}
        placeholder="Your Name"
        placeholderTextColor="#888"
        value={name}
        onChangeText={setName} // updates name state
      />
      <TextInput
        style={styles.input}
        placeholder="Your Email"
        placeholderTextColor="#888"
        keyboardType="email-address" // shows email keyboard
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Your Message"
        placeholderTextColor="#888"
        multiline // allows multiple lines
        value={message}
        onChangeText={setMessage}
      />

      {/* 🌈 Gradient Button using expo-linear-gradient */}
      <TouchableOpacity onPress={handleSend} activeOpacity={0.8}>
        <LinearGradient
          colors={["#007AFF", "#00C6FF"]} // gradient colors
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Send Message</Text>
        </LinearGradient>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ContactScreen;

// 💅 All styles used in the screen
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,               // allows ScrollView to expand vertically
    padding: 20,
    backgroundColor: "#f5f7fa", // light background for soft look
     paddingBottom: 100, 
  },
  headerImage: {
    height: 180,
    marginBottom: 20,
    overflow: "hidden",        // hides any overflow from rounded corners
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)", // dark overlay for contrast
    justifyContent: "center",            // center text vertically
    alignItems: "center",                // center text horizontally
    borderRadius: 15,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  subHeader: {
    fontSize: 14,
    color: "#ddd",
    marginTop: 5,
  },
  infoCard: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4, // Android shadow
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
    color: "#333",
  },
  infoText: {
    fontSize: 15,
    color: "#555",
    marginTop: 2,
  },
  formHeader: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 15,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2, // small shadow for depth
  },
  button: {
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
});
