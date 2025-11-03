import { ADD_TO_CARD, REMOVE_FROM_CARD } from './constants';

const initialState = [];

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CARD:
      // prevent duplicates
      if (state.some((i) => i.name === action.data.name)) {
        return state;
      }
      return [...state, action.data];

    case REMOVE_FROM_CARD:
      // remove by item name
      return state.filter((i) => i.name !== action.data);

    default:
      return state;
  }
};
