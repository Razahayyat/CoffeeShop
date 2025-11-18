import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Alert, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { removefromcard } from "../components/redux/action";

// Import your background image
import bgImage from "../assets/images//coffee -spl.jpg";

const paymentMethods = [
  { name: "Credit Card", icon: "card-outline", emoji: "💳", description: "Pay using Visa, MasterCard or Amex" },
  { name: "PayPal", icon: "logo-paypal", emoji: "🅿️", description: "Pay securely with your PayPal account" },
  { name: "Razorpay", icon: "flash-outline", emoji: "⚡", description: "Pay online via Razorpay gateway" },
  { name: "JazzCash", icon: "cash-outline", emoji: "🎷", description: "Pay using your JazzCash mobile account" },
  { name: "Easypaisa", icon: "logo-euro", emoji: "💸", description: "Pay via Easypaisa wallet or account" },
  { name: "Bank Transfer", icon: "bank-outline", emoji: "🏦", description: "Transfer funds directly from your bank" },
  { name: "Cash on Delivery", icon: "cash-outline", emoji: "💵", description: "Pay when the order arrives at your doorstep" },
];

const PaymentOptions = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart) || [];
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePaymentMethod = (method) => {
    Alert.alert("Payment Successful", `You paid $${total.toFixed(2)} via ${method}`);
    cartItems.forEach((item) => dispatch(removefromcard(item.id)));
    router.replace("/(tabs)/HomeScreen");
  };

  const handleBack = () => router.back();

  return (
    <ImageBackground source={bgImage} style={styles.container} resizeMode="cover">
      {/* Advanced Header */}
      <LinearGradient
        colors={["#FFB74D", "#D2691E"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Payment Method</Text>
        <View style={styles.cartBadge}>
          <Text style={styles.cartBadgeText}>{cartItems.length}</Text>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.name}
            style={styles.optionCard}
            activeOpacity={0.85}
            onPress={() => handlePaymentMethod(method.name)}
          >
            <LinearGradient
              colors={["#FFB74D", "#D2691E"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.optionGradient}
            >
              <View style={styles.iconContainer}>
                <Text style={styles.optionEmoji}>{method.emoji}</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.optionText}>{method.name}</Text>
                <Text style={styles.optionDescription}>{method.description}</Text>
              </View>
              <Ionicons name="chevron-forward-outline" size={24} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </ImageBackground>
  );
};

export default PaymentOptions;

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
  cartBadge: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: { color: "#D2691E", fontWeight: "700" },

  scrollContainer: { paddingHorizontal: 20, paddingBottom: 40 },

  optionCard: {
    marginVertical: 10,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  optionGradient: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 16,
    backgroundColor: "rgba(0,0,0,0.2)", // slight overlay for better readability
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  optionEmoji: { fontSize: 28 },
  textContainer: { flex: 1 },
  optionText: { fontSize: 20, fontWeight: "700", color: "#fff" },
  optionDescription: { fontSize: 14, color: "#fff", marginTop: 4 },
});
