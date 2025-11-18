import { combineReducers } from "redux";
import {
  ADD_FAVORITE,
  ADD_TO_CARD,
  REMOVE_FAVORITE,
  REMOVE_FROM_CARD,
  UPDATE_QUANTITY,
} from "./constants";

// Cart reducer
const initialCartState = [];

const cartReducer = (state = initialCartState, action) => {
  switch (action.type) {
    case ADD_TO_CARD:
      // if item already in cart, increase quantity
      const exists = state.find((i) => i.name === action.data.name);
      if (exists) {
        return state.map((i) =>
          i.name === action.data.name
            ? { ...i, quantity: (i.quantity || 1) + 1 }
            : i
        );
      }
      return [...state, { ...action.data, quantity: 1 }];

    case REMOVE_FROM_CARD:
      return state.filter((i) => i.name !== action.data);

    case UPDATE_QUANTITY:
      return state.map((i) =>
        i.name === action.data.itemName
          ? { ...i, quantity: action.data.quantity }
          : i
      );

    default:
      return state;
  }
};

// Favorite reducer
const initialFavoriteState = [];

const favoriteReducer = (state = initialFavoriteState, action) => {
  switch (action.type) {
    case ADD_FAVORITE:
      if (!state.some((i) => i.id === action.data.id)) {
        return [...state, action.data];
      }
      return state;

    case REMOVE_FAVORITE:
      return state.filter((i) => i.id !== action.data); // fixed bug

    default:
      return state;
  }
};

export default combineReducers({
  cart: cartReducer,
  favorites: favoriteReducer,
});
