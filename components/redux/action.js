import {
  ADD_FAVORITE,
  ADD_TO_CARD,
  REMOVE_FAVORITE,
  REMOVE_FROM_CARD,
  UPDATE_QUANTITY,
} from "./constants";

// 🛒 CART ACTIONS
export const addTOCard = (item) => ({
  type: ADD_TO_CARD,
  data: item,
});

export const removefromcard = (itemName) => ({
  type: REMOVE_FROM_CARD,
  data: itemName,
});

export const updateQuantity = (itemName, quantity) => ({
  type: UPDATE_QUANTITY,
  data: { itemName, quantity },
});

// ❤️ FAVORITE ACTIONS
export const addFavorite = (item) => ({
  type: ADD_FAVORITE,
  data: item,
});

export const removeFavorite = (id) => ({
  type: REMOVE_FAVORITE,
  data: id,
});
