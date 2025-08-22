import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import AuthSlice from './features/authSlice';
import chatSlice from './features/chatSlice';
import loaderReducer from './features/loaderSlice';
import settingReducer from './features/settingSlice';

/**
 * Creating persist and setting key, and data
 */
const persistConfig = {
  key: 'telepath-admin',
  storage,
  blacklist: [],
};

/**
 * Combinining multiple reducers
 */
const rootReducer = combineReducers({
  user: AuthSlice,
  loader: loaderReducer,
  setting: settingReducer,
  chat: chatSlice,
});

/**
 * Setting data from reducers to persist in local storage
 */
const persistedReducer = persistReducer(persistConfig, rootReducer);
/**
 * Configuring store so we can use it later in our APP
 */
const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false, // Disable serializable check for react-query compatibility
    }),
  devTools: { trace: true, traceLimit: 1 },
});
// getting persist data from persistStore
const persistor = persistStore(store);
export { persistor, store };
export * from './features';
