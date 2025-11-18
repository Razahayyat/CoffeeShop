import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router"; // 👈 Import router
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";

const Header = () => {
  const router = useRouter(); // 👈 Initialize router
  const cartItems = useSelector((state) => state.cart);
  const cartCount = cartItems.length;

  const handleCartPress = () => {
router.push("/add_to_card"); // ✅ Correct path
  };

  return (
    <View style={styles.header}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>☕ Our Coffee Menu</Text>
        <Text style={styles.subtitle}>Freshly brewed happiness in every cup</Text>
      </View>

      {/* Cart Icon */}
      <TouchableOpacity style={styles.cartContainer} onPress={handleCartPress}>
        <Ionicons name="cart-outline" size={28} color="#fff" />
        {cartCount > 0 && (
          <View style={styles.cartBadge}>
            <Text style={styles.cartText}>{cartCount}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Header;

// 💅 Styles
const styles = StyleSheet.create({
  header: {
    backgroundColor: "#6F4E37",
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },
  textContainer: { flex: 1 },
  title: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  subtitle: { fontSize: 14, color: "#EDE0D4", marginTop: 4 },
  cartContainer: { position: "relative", padding: 6 },
  cartBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#FFD700",
    borderRadius: 12,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  cartText: { color: "#000", fontWeight: "bold", fontSize: 12 },
});
