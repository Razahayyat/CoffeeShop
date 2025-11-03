import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './rootReducer';

const store =configureStore({
  reducer:rootReducer  
});

export default store;

// import { legacy_createStore as createStore } from 'redux';
// import filterReducer from './filterReducer';
// const store = createStore(filterReducer);
// export default store;