import axios from "axios";
import {
  websiteBaseURL,
  adminPanelBaseURL,
  googleMapApiKey,
  socketUrl,
} from "./config";
//////////////////////////Website BaseUrl and EndPoints//////////////

// const clientUrl = "http://192.168.100.73:8081";
////////
const clientBaseURL = axios.create({
  baseURL: websiteBaseURL,
});

const clientEndPoints = {
  ////////////////Website Static Centent////////////////
  staticContent: "/api/get-website-content",
  ////////////////Homepage////////////
  getSystemSettings: "/api/get-settings",
  ///////////////////Authentication/////////
  signup: "/api/auth/users/add",
  login: "/api/auth/users/login",
  resendOTP: "/api/auth/users/resend-otp",
  verifyOTP: "/api/auth/users/validate-email",
  googleLogin: "/api/auth/google/callback",
  facebookLogin: "/api/auth/facebook/callback",
  resetPassword: "/api/auth/users/reset-password",
  ////////////////////////////////////////
  getUserData: "/api/auth/profile",
  GetAllChats: "/api/chat/users",
  GETSpecificChat: "/api/chat/all",
  SendMessage: "/api/chat/add",
  fieldOptions: "/api/data/field-options",
  ///////////Ads Posting///////////////////

  vinNumber: "/api/data/vinlookup",
  adsSummary: "/api/vehicles/summary",
  adsSummaryWithCategory: "/api/vehicles/summary-cat",
  adsDetails: "/api/vehicles/details",
  getAllSummary: "/api/vehicles/summary-sorted/all",
  ///////////////////////////////////
  fileUpload: "/api/files/upload",
  homeScreen: "/api/home",
  sitemap: "/api/sitemap.xml",
  contactUs: "/api/contact-us",
  getFilter: "/api/vehicles/get-filters",
  favouriteAds: "/api/user/favourites",
  getUserProfile: "/api/user/profile",
  checkToken: "/api/check-token",
  getNavbarData: "api/user/navbar-data",
  verifyNumber: "/api/auth/users/number-otp",
  verifyNumberOTP: "/api/auth/users/validate-number",
  updateProfile: "/api/user/profile/update",
  deletenotification: "/api/user/remove-notification",
  ///////////////Save Search////////////
  searchAds: "/api/search/",
  mySearches: "/api/user/my-searches",
  saveSearch: "api/vehicles/save-search",
  updateSearch: "/api/vehicles/update-search",
  deleteSearch: "/api/vehicles/delete-search",
  /////////
  // Block user api endpoint
  blockUser: "/api/user/block-user",
  //////
  //////////////////
  //   My Ads  //
  myAllAds: "/api/user/my-ads",
  getUserAds: "/api/vehicles/user-ads",
  deleteMyads: "/api/user/delete-my-ads",
  editAd: "/api/vehicles/summary",

  // Add more endpoints as needed
  allNotificationsendpoint: "/api/user/my-notifications",
  //deleteAllChat api endpoints is start from here
  deleteUser: "/api/chat/delete-all",
  //deleteAllChat api endpoints is end here
  //deleteChatMsgs api endpoints is start from here
  deleteChat: "/api/chat/delete",
  //deleteChatMsgs api endpoints is end here
  //languageTranslation endpoint
  getLanguageTranslation: "/api/get-translations",
  editAdAdmin: "/api/admin/edit-ad",
  //Notificartion Mark as Read endpoint
  notificationMarkAsRead: "/api/user/update-notification",
};

/////////////////////////////Admin Panel BaseURL and EndPoints////////////

// const adminUrl = "http://192.168.100.57:8080/api";
const adminBaseURL = axios.create({
  baseURL: adminPanelBaseURL,
});
const adminEndPoints = {
  category: "/category",
  categoryFields: "/data/get-category-fields",
  customFields: "/data/customfir",
  categoryFieldsnew: `/data/get-category-fields-details`,
  gatCategory: "/category",
};
/////////////////////////////////////////////////////////////
export {
  clientBaseURL,
  clientEndPoints,
  googleMapApiKey,
  adminBaseURL,
  adminEndPoints,
  socketUrl,
};
