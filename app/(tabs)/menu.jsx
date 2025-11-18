import React from "react";
import { StyleSheet, View } from "react-native";
import Header from "../../components/header"; // Changed from ../ to ../../
import Product from "../../components/product";

const Menu = () => {
  return (
    <View style={styles.container}>
      <Header />
      <Product />
    </View>
  );
};

export default Menu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF3E0",
     paddingBottom: 100, 
  },
});
