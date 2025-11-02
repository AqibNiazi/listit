import { combineReducers, configureStore } from "@reduxjs/toolkit";
import modelReducer from "./modelSlice";
import loginReducer from "./loginSlice";
import adsReducer from "./adsSlice";
import adsModelReducer from "./adsModelSlice";
import categoryReducer from "./categorySlice";
import customFieldReducer from "./customFieldSlice";
import adsSpecificSummaryReducer from "./adsSpecificSummary";
import systemSettingsReducer from "./systemSettingsSlice";
import userSpecificAdsReducer from "./userSpecificAdsSlice";
import authReducer from "./authSlice";
import staticContentReducer from "./staticContentSlice";

import adsDataReducer from "./adsDataSlice";
import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";
import sidebarShowSlice from "../admin/store/slices/sidebarShowSlice";
import changeLanguageSlice from "../admin/store/slices/changeLanguageSlice";
import favouriteAdsReducer from "./favouriteAdsSlice";
import { thunk } from "redux-thunk";
import selectedAdCategorySlice from "../admin/store/slices/AdsSlice/selectedAdCategorySlice";
import displayAdsSlice from "../admin/store/slices/AdsSlice/displayAdsSlice";
import MyAdsDataSlice from "./myAdsSlice";
import FiltersValuesSlice from "./filtersValuesSlice";
import HomeSearchValuesSlice from "./homeSearchStatusSlice";
import reportAdSlice from "./reportAdSlice";
import selectedUserAdSlice from "../admin/store/slices/userAdsSlice/selectedUserAdSlice";
import displayUserAdsSlice from "../admin/store/slices/userAdsSlice/displayUserAdsSlice";
import navigationNotificationSlice from "./navigationOnNotificationSlice";
import adminSlice from "../admin/store/slices/adminSlice";
import translationSlice from "./translationSlice";
import EditDataSlice from "../admin/store/slices/AdsSlice/EditDataSlice";
import FilterControlRefresh from "./FilterControlRefresh";
import cityFilterSlice from "./cityFilterSlice";
import navbarDataSlice from "./navbarDataSlice";
const persistConfig = {
  key: "root",
  version: "1",
  storage,
};

const rootReducer = combineReducers({
  adsData: adsDataReducer,
  auth: authReducer,
  category: categoryReducer,
  model: modelReducer,
  login: loginReducer,
  ads: adsReducer,
  adsModel: adsModelReducer,
  staticContent: staticContentReducer,
  customFields: customFieldReducer,
  adsSpecificSummary: adsSpecificSummaryReducer,
  userSpecificAds: userSpecificAdsReducer,
  favouriteAds: favouriteAdsReducer,
  myAdsDataSlice: MyAdsDataSlice,
  reportAdSlice: reportAdSlice,
  systemSettings: systemSettingsReducer,
  notificationNavigationState: navigationNotificationSlice,
  translationSlice,
  FilterControlRefresh,
  cityFilterSlice,
  navbarDataSlice,
  // admin reducers
  sidebarShow: sidebarShowSlice,
  languageSlice: changeLanguageSlice,
  selectedAdCategorySlice: selectedAdCategorySlice,
  dispalyAdSlice: displayAdsSlice,
  filterValues: FiltersValuesSlice,
  homeSearchValuesSlice: HomeSearchValuesSlice,
  selectedUserAdSlice,
  displayUserAdsSlice,
  adminSlice,
  EditDataSlice: EditDataSlice,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);
const store = configureStore({
  reducer: persistedReducer,
  middleware: [thunk],
});

export default store;
