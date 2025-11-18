import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";

// Background image
const bgImage = require("../assets/images/coffee -spl.jpg");

const Checkout = () => {
  const router = useRouter();
  const cartItems = useSelector((state) => state.cart) || [];

  // ✅ Helper to parse price like "PKR 350" to number
  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    return Number(priceStr.replace(/[^0-9.-]+/g, ""));
  };

  const total = cartItems.reduce(
    (sum, item) => sum + parsePrice(item.price) * (Number(item.quantity) || 1),
    0
  );

  const handleGoToPayment = () => {
    router.push({
      pathname: "/payment-options",
      params: { total: total.toFixed(2) },
    });
  };

  const handleBack = () => {
    router.back(); // Navigate back
  };

  return (
    <ImageBackground source={bgImage} style={styles.container} resizeMode="cover">
      {/* Header */}
      <LinearGradient
        colors={["#FFB74D", "#D2691E"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
      </LinearGradient>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Your Order</Text>
        <Text style={styles.total}>Total: PKR {total.toFixed(2)}</Text>

        <TouchableOpacity style={styles.payButton} onPress={handleGoToPayment}>
          <LinearGradient
            colors={["#FFB74D", "#D2691E"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.payButtonGradient}
          >
            <Text style={styles.payText}>Pay Now</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default Checkout;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF7ED" },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  backButton: { marginRight: 12 },
  headerTitle: { fontSize: 26, fontWeight: "bold", color: "#fff", flex: 1, textAlign: "center" },

  // Content
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.2)",
    marginTop: 30,
    marginHorizontal: 20,
    borderRadius: 20,
  },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff", marginBottom: 20 },
  total: { fontSize: 22, color: "#fff", marginBottom: 40 },

  // Pay Button
  payButton: { width: "100%", borderRadius: 12, overflow: "hidden" },
  payButtonGradient: {
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  payText: { color: "#fff", fontSize: 18, fontWeight: "700" },
});
