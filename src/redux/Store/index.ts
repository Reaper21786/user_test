import { combineReducers, configureStore, createAction } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { onBoardingApisService } from "../apiService/onBoardingApisService";
import { env } from "../../utils/Validation/zodValidation";
import { userProfileApisService } from "../apiService/userProfileApisService";
import { examApisService } from "../apiService/examApisService";
import { ocrApisService } from "../apiService/ocrApisService";
import { analyticsApisService } from "../apiService/analyticsApisService";
import { classesApiService } from "../apiService/classesApiService";
import userPersist from "../Slices/userPersist";
import userData from "../Slices/userData";
import { syllabusApi } from "../apiService/syllabusService";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["userPersist", "userData"],
  timeout: undefined
};

// 🔹 Create a reset action
export const resetStore = createAction("RESET_STORE");

const appReducer = combineReducers({
  [onBoardingApisService.reducerPath]: onBoardingApisService.reducer,
  [userProfileApisService.reducerPath]: userProfileApisService.reducer,
  [examApisService.reducerPath]: examApisService.reducer,
  [ocrApisService.reducerPath]: ocrApisService.reducer,
  [analyticsApisService.reducerPath]: analyticsApisService.reducer,
  [classesApiService.reducerPath]: classesApiService.reducer,
  [syllabusApi.reducerPath]: syllabusApi.reducer,
  userPersist,
  userData
});

// Create a root reducer that handles the reset action
const rootReducer = (state: any, action: any) => {
  if (action.type === resetStore.type) {
    // Clear the persisted storage
    storage.removeItem("persist:root");
    // Return undefined to reset all reducers to their initial state
    return undefined;
  }
  return appReducer(state, action);
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    }).concat(
      onBoardingApisService.middleware,
      userProfileApisService.middleware,
      ocrApisService.middleware,
      examApisService.middleware,
      analyticsApisService.middleware,
      classesApiService.middleware,
      syllabusApi.middleware
    ),
  devTools: env.VITE_REACT_APP_PRODUCTION === "development"
});

export { store };

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
