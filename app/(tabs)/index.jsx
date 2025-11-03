import icedCoffeeImg from "@/assets/images/iced.jpg";
import React from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';

const Home = () => {
  return (
    <View style={styles.container}>
      <ImageBackground 
        source={icedCoffeeImg} 
        style={styles.image} 
        resizeMode='cover'
      >
        <Text style={styles.title}>Coffee Shop</Text>
      </ImageBackground>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
  },
  image: {
    width: "100%",
    height: "100%",
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: 'white',
    fontSize: 42,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    marginBottom: 120,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
});
