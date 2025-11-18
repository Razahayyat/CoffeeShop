import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import {
  Alert,
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { removefromcard, updateQuantity } from "../components/redux/action";

const bgImage = require("../assets/images/coffee -spl.jpg");

const AddToCard = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const cartItems = useSelector((state) => state.cart) || [];

  const handleBack = () => router.back();

  const handleRemove = (name) => {
    Alert.alert("Remove Item", "Remove this item from your cart?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => dispatch(removefromcard(name)),
      },
    ]);
  };

  const handleQuantityChange = (name, newQuantity) => {
    if (newQuantity < 1) return;
    dispatch(updateQuantity(name, newQuantity));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert("Cart Empty", "Please add some items to continue.");
      return;
    }
    router.push("/checkout");
  };

  // ✅ Parse price from string like "PKR 350"
  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    return Number(priceStr.replace(/[^0-9.-]+/g, ""));
  };

  const total = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + parsePrice(item.price) * (Number(item.quantity) || 1),
        0
      ),
    [cartItems]
  );

  const renderItem = ({ item }) => {
    const quantity = Number(item.quantity) || 1;
    const priceNumber = parsePrice(item.price);

    return (
      <View style={styles.card}>
        <Image source={item.image} style={styles.image} />
        <View style={styles.details}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>PKR {priceNumber.toFixed(2)}</Text>

          <View style={styles.quantityContainer}>
            <TouchableOpacity
              style={styles.quantityBtn}
              onPress={() => handleQuantityChange(item.name, quantity - 1)}
            >
              <Ionicons name="remove-outline" size={20} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity
              style={styles.quantityBtn}
              onPress={() => handleQuantityChange(item.name, quantity + 1)}
            >
              <Ionicons name="add-outline" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => handleRemove(item.name)}
          style={styles.deleteBtn}
        >
          <Ionicons name="trash-outline" size={26} color="#E57373" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <ImageBackground source={bgImage} style={styles.container} resizeMode="cover">
      <LinearGradient
        colors={["#FFB74D", "#D2691E"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🛒 Your Cart</Text>
      </LinearGradient>

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your cart is empty!</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.name}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 180 }}
          />

          <View style={styles.footer}>
            <View>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalText}>PKR {total.toFixed(2)}</Text>
            </View>

            <TouchableOpacity onPress={handleCheckout}>
              <LinearGradient
                colors={["#D2691E", "#FFB74D"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.checkoutButton}
              >
                <Text style={styles.checkoutText}>Proceed to Checkout</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </>
      )}
    </ImageBackground>
  );
};

export default AddToCard;

const styles = StyleSheet.create({
  container: { flex: 1 },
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
    elevation: 6,
  },
  backButton: { marginRight: 10 },
  headerTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    flex: 1,
    textAlign: "center",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.95)",
    padding: 14,
    marginVertical: 8,
    marginHorizontal: 14,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
  },
  image: { width: 80, height: 80, borderRadius: 16, marginRight: 14 },
  details: { flex: 1 },
  name: { fontSize: 18, fontWeight: "600", color: "#4B3832" },
  price: { fontSize: 15, color: "#8B4513", marginTop: 4 },
  quantityContainer: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  quantityBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#4B3832",
    justifyContent: "center",
    alignItems: "center",
  },
  quantityText: { fontSize: 16, fontWeight: "600", marginHorizontal: 12 },
  deleteBtn: { marginLeft: 10 },
  emptyContainer: { alignItems: "center", marginTop: 100 },
  emptyText: { textAlign: "center", fontSize: 18, color: "#fff", fontWeight: "500" },
  footer: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.95)",
    padding: 18,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 8,
    elevation: 6,
  },
  totalLabel: { fontSize: 14, color: "#999" },
  totalText: { fontSize: 22, fontWeight: "700", color: "#4B3832" },
  checkoutButton: { paddingVertical: 14, paddingHorizontal: 30, borderRadius: 20 },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
