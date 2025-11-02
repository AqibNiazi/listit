import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AppLayout from "../layout";

import {
  HomePage,
  AdsMenu,
  VinNumber,
  AdsSummary,
  AdsDetails,
  AdsAgreement,
  AboutUs,
  MyAds,
  CarListing,
  TermsOfUse,
  PrivacyPolicy,
  FAQ,
  ContactUs,
  Notifications,
  MySearches,
  Favourites,
  Chats,
  ProductDetails,
  Profile,
  AccountSettings,
  UserAds,
  EditAds,
  Sitemap,
} from "@components";
import AdminLogin from "../admin/pages/login/Login";
import ProtectedRoot from "../admin/components/protectedRoot/ProtectedRoot";
import Dashboard from "../admin/pages/dashboard/Dashboard";
import AllAdvertismentsMain from "../admin/pages/AllAdvertisments/AllAdvertismentsMain";
import AdsDetail from "../admin/pages/AdDetail/AdsDetail";
import AllMembers from "../admin/pages/allMembers/AllMembers";
import AdminProfile from "../admin/pages/profile/Profile";
import Users from "../admin/pages/Users/Users";
import ReportedAds from "../admin/pages/Reported Ads/ReportedAds";
import UserAdsMain from "../admin/pages/usersAds/UserAdsMain";
import Logs from "../admin/pages/logs/Logs";
import { languageState } from "../store/translationSlice";
import { useSelector } from "react-redux";
import EditAd from "../admin/pages/EditAd/EditAd";
import CategoryWiseAds from "../admin/pages/CategoryWiseAds/CategoryWiseAds";
import EmailTemplate from "../admin/pages/EmailTemplate/EmailTemplate";
import BannerImage from "../admin/pages/BannerImage/BannerImage";
import EditedAds from "../admin/pages/EditedAds/EditedAds";
const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const AppRoutes = () => {
  const lang = useSelector(languageState);
  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={lang === "en" ? "font-Montserrat" : "!font-Tajawal"}
    >
      <ScrollToTop />
      <Routes>
        <Route path="/sitemap" element={<Sitemap />} />
        <Route path="/ads-menu" element={<AdsMenu />} />
        <Route path="/ads-menu/vin-number" element={<VinNumber />} />
        <Route
          path="/ads-menu/vin-number/ads-summary"
          element={<AdsSummary />}
        />
        <Route path="/ads-menu/ads-details" element={<AdsDetails />} />
        <Route
          path="/ads-menu/vin-number/ads-summary/ads-details"
          element={<AdsDetails />}
        />
        <Route
          path="/ads-menu/ads-details/ads-agreement"
          element={<AdsAgreement />}
        />
        <Route
          path="/ads-menu/vin-number/ads-summary/ads-details/ads-agreement"
          element={<AdsAgreement />}
        />
        <Route path="/my-ads/edit-ads" element={<EditAds />} />

        {/* ... Other routes ... */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/notifications" element={<Notifications />} />

          <Route path="/my-searches" element={<MySearches />} />
          <Route path="/my-profile" element={<Profile />} />
          <Route path="/account-settings" element={<AccountSettings />} />
          <Route path="/my-favourites" element={<Favourites />} />
          <Route path="/chats" element={<Chats />} />
          <Route path="/my-ads" element={<MyAds />} />
          <Route path="/user-ads" element={<UserAds />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/ad/*" element={<ProductDetails />} />
          <Route path="/car-listing" element={<CarListing />} />
          <Route path="/car-listing/:id" element={<CarListing />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/term-of-use" element={<TermsOfUse />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Route>

        {/*-------------------------------------------- admin routes start --------------------------------*/}

        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoot />}>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route
            path="/admin/analytics/ad-posted-per-user"
            element={"ad-posted-per-user"}
          />
          <Route
            path="/admin/analytics/category-wise-ads"
            element={<CategoryWiseAds />}
          />
          <Route
            path="/admin/allAdvertisements"
            element={<AllAdvertismentsMain />}
          />
          <Route
            path="/admin/userAdvertisements/:id"
            element={<UserAdsMain />}
          />
          <Route path="/admin/:id" element={<ReportedAds />} />
          <Route path="/admin/allAdvertisements/:id" element={<AdsDetail />} />
          <Route path="/admin/adminstration/members" element={<AllMembers />} />
          {/* <Route path="/admin/adminstration/role" element={"role"} /> */}
          <Route path="/admin/allWebUsers" element={<Users />} />
          <Route path="/admin/auditLog" element={<Logs />} />
          <Route path="/admin/settings/profile" element={<AdminProfile />} />
          <Route
            path="/admin/settings/profile/:id"
            element={<AdminProfile />}
          />
          <Route
            path="/admin/settings/emailTemplate"
            element={<EmailTemplate />}
          />
          <Route path="/admin/settings/bannerImage" element={<BannerImage />} />

          <Route path="/admin/edited/:id" element={<EditAd />} />
          <Route path="/admin/editedads" element={<EditedAds />} />
        </Route>
        {/*-------------------------------------------- admin routes ends --------------------------------*/}
      </Routes>
    </div>
  );
};

export default AppRoutes;
