// Import Ionicons for heart (favorite) icons
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Animated,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  addFavorite,
  addTOCard,
  removeFavorite,
  removefromcard
} from "./redux/action";

// ☕ Menu items data
const menuItems = [
  { id: "1", name: "Cappuccino", price: "PKR 350", category: "Hot", image: { uri: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500" } },
  { id: "3", name: "Latte", price: "PKR 400", category: "Hot", image: { uri: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500" } },
  { id: "5", name: "Iced Coffee", price: "PKR 300", category: "Cold", image: { uri: "https://images.unsplash.com/photo-1494314671902-399b18174975?w=500" } },
  { id: "6", name: "Americano", price: "PKR 280", category: "Hot", image: { uri: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=500" } },
  { id: "8", name: "Flat White", price: "PKR 380", category: "Hot", image: { uri: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500" } },
  { id: "11", name: "Hot Chocolate", price: "PKR 350", category: "Hot", image: { uri: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500" } },
];

// 🧩 Product Component
const Product = () => {
  const dispatch = useDispatch();

  // ✅ Get cart and favorite items from Redux store
  const cartItems = useSelector((state) => state.cart || []);
  const favoriteItems = useSelector((state) => state.favorites || []);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // ✅ Check if item is already in cart
  const isItemInCart = (itemName) => {
    return Array.isArray(cartItems) && cartItems.some((item) => item.name === itemName);
  };

  // ✅ Check if item is in favorites
  const isItemInFavorites = (itemId) => {
    return Array.isArray(favoriteItems) && favoriteItems.some((fav) => fav.id === itemId);
  };

  // 🔍 Filter items based on search & category
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // ❤️ Toggle favorite (Redux)
  const toggleFavorite = (item) => {
    if (isItemInFavorites(item.id)) {
      dispatch(removeFavorite(item.id));
    } else {
      dispatch(addFavorite(item));
    }
  };

  // ➕ Add to cart
  const handleAddToCard = (item) => {
    dispatch(addTOCard(item));
  };

  // ➖ Remove from cart
  const handleRemoveFromCard = (item) => {
    dispatch(removefromcard(item.name));
  };

  return (
    <View style={styles.container}>
      {/* 🔍 Search Bar */}
      <TextInput
        style={styles.searchBox}
        placeholder="🔍 Search coffee..."
        value={search}
        onChangeText={setSearch}
      />

      {/* 📂 Category Filter */}
      <View style={styles.categories}>
        {["All", "Hot", "Cold"].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryButton,
              selectedCategory === cat && styles.activeCategory,
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === cat && styles.activeCategoryText,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ☕ Coffee Menu */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const itemAdded = isItemInCart(item.name);
          const itemFavorite = isItemInFavorites(item.id);

          return (
            <Animated.View style={styles.card}>
              <View style={styles.textContainer}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>{item.price}</Text>

                {itemAdded ? (
                  <TouchableOpacity
                    style={[styles.cartBtn, { backgroundColor: "#a83b3b" }]}
                    onPress={() => handleRemoveFromCard(item)}
                  >
                    <Text style={styles.cartText}>Remove from Cart</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={styles.cartBtn}
                    onPress={() => handleAddToCard(item)}
                  >
                    <Text style={styles.cartText}>Add to Cart</Text>
                  </TouchableOpacity>
                )}
              </View>

              <View style={{ alignItems: "center" }}>
                <Image source={item.image} style={styles.itemImage} resizeMode="cover" />
                <TouchableOpacity onPress={() => toggleFavorite(item)}>
                  <Ionicons
                    name={itemFavorite ? "heart" : "heart-outline"}
                    size={26}
                    color={itemFavorite ? "red" : "#6F4E37"}
                    style={{ marginTop: 8 }}
                  />
                </TouchableOpacity>
              </View>
            </Animated.View>
          );
        }}
      />
    </View>
  );
};

export default Product;

// 🎨 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF3E0",
  },
  searchBox: {
    margin: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    elevation: 2,
    fontSize: 16,
  },
  categories: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
  },
  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    marginHorizontal: 5,
    borderRadius: 20,
    backgroundColor: "#EDE0D4",
  },
  activeCategory: {
    backgroundColor: "#6F4E37",
  },
  categoryText: {
    color: "#4E342E",
    fontWeight: "600",
  },
  activeCategoryText: {
    color: "#fff",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 18,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  itemImage: {
    width: 100,
    height: 100,
    borderRadius: 14,
    backgroundColor: "#f0f0f0",
  },
  textContainer: {
    flex: 1,
    marginRight: 14,
  },
  itemName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#4E342E",
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#6F4E37",
    marginVertical: 6,
  },
  cartBtn: {
    backgroundColor: "#6F4E37",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  cartText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
