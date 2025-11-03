// components/redux/rootReducer.js
import { combineReducers } from 'redux';
import { cartReducer } from './cartReducer'; // ✅ import your cart reducer
import { reducer as userReducer } from './userReducer';

const rootReducer = combineReducers({
  user: userReducer,      // handles user state
  cart: cartReducer,      // handles cart items
});

export default rootReducer;
