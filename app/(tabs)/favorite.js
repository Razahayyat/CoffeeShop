import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef } from "react";
import {
  Alert,
  Animated,
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  addTOCard,
  removeFavorite,
  removefromcard,
} from "../../components/redux/action";

const FavoriteScreen = () => {
  const favorites = useSelector((state) => state.favorites || []);
  const cart = useSelector((state) => state.cart || []);
  const dispatch = useDispatch();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const isInCart = (itemName) =>
    Array.isArray(cart) && cart.some((x) => x.name === itemName);

  const handleRemove = (item) => {
    Alert.alert(
      "Remove Favorite",
      `Remove "${item.name}" from favorites?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          onPress: () => dispatch(removeFavorite(item.id)),
          style: "destructive",
        },
      ]
    );
  };

  const handleClearAll = () => {
    if (favorites.length === 0) return;
    Alert.alert("Clear Favorites", "Remove all favorite items?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear All",
        onPress: () =>
          favorites.forEach((item) => dispatch(removeFavorite(item.id))),
        style: "destructive",
      },
    ]);
  };

  const handleCartToggle = (item) => {
    if (isInCart(item.name)) {
      dispatch(removefromcard(item.name));
    } else {
      dispatch(addTOCard(item));
    }
  };

  const renderItem = ({ item, index }) => {
    const added = isInCart(item.name);
    return (
      <Animated.View
        style={[
          styles.card,
          {
            opacity: fadeAnim,
            transform: [
              {
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20 * (index + 1), 0],
                }),
              },
            ],
          },
        ]}
      >
        <Image source={item.image} style={styles.image} />
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>{item.price}</Text>

          <TouchableOpacity
            style={[
              styles.cartBtn,
              added
                ? { backgroundColor: "#b13b3b" }
                : { backgroundColor: "#FF8C42" },
            ]}
            onPress={() => handleCartToggle(item)}
          >
            <Ionicons
              name={added ? "cart-outline" : "cart"}
              size={16}
              color="#fff"
            />
            <Text style={styles.cartText}>
              {added ? " Remove from Cart" : " Add to Cart"}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.removeBtn}
          onPress={() => handleRemove(item)}
        >
          <Ionicons name="trash-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <ImageBackground
      source={require("../../assets/images/coffee -spl.jpg")} // check the path
      style={styles.background}
      resizeMode="cover"
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.35)", "rgba(0,0,0,0.15)"]}
        style={styles.container}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Ionicons name="heart" size={28} color="#FF6F61" style={{ marginRight: 8 }} />
            <Text style={styles.title}>Favorite Drinks</Text>
          </View>

          {favorites.length > 0 && (
            <TouchableOpacity onPress={handleClearAll} style={styles.clearBtn}>
              <Ionicons name="trash-bin" size={16} color="#fff" />
              <Text style={styles.clearText}>Clear All</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* FAVORITES LIST */}
        {favorites.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="heart-outline" size={90} color="#fff" />
            <Text style={styles.emptyText}>No favorites yet!</Text>
            <Text style={styles.emptySub}>
              Tap the ❤️ icon on coffee items to add them here.
            </Text>
          </View>
        ) : (
          <FlatList
            data={favorites}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 120 }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </LinearGradient>
    </ImageBackground>
  );
};

export default FavoriteScreen;

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: {
    flex: 1,
    paddingTop: 50,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 16,
    marginVertical: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    textShadowColor: "#000",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  clearBtn: {
    flexDirection: "row",
    backgroundColor: "#D84315",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 4,
  },
  clearText: {
    color: "#fff",
    fontSize: 14,
    marginLeft: 5,
    fontWeight: "600",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 10,
    borderRadius: 22,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 18,
    backgroundColor: "#f0f0f0",
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#4E342E",
  },
  price: {
    fontSize: 16,
    color: "#8D6E63",
    marginVertical: 6,
  },
  cartBtn: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginTop: 8,
  },
  cartText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  removeBtn: {
    backgroundColor: "#B00020",
    padding: 10,
    borderRadius: 14,
    marginLeft: 10,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  emptyText: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "700",
    marginTop: 18,
  },
  emptySub: {
    fontSize: 16,
    color: "#fff",
    marginTop: 6,
    textAlign: "center",
  },
});
