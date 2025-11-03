import { Slot } from "expo-router";
import React from "react";
import { Provider } from "react-redux";
import store from "../../components/redux/store";
export default function CoffeeaLayout() {
  return (
    <Provider store={store}>
      <Slot /> 
    </Provider>
  );
}
