import React, { useState } from "react";
import "./sidebar.css";
import { Menu, Drawer } from "antd";
import Logo from "../../assets/icons/logo.svg";
import Dash from "../../assets/icons/dashboard.svg";
import SideCustom from "../../assets/icons/sidecustom.svg";
import SideAds from "../../assets/icons/sideads.svg";
import SideAdmin from "../../assets/icons/sideadmin.svg";
import SideWebUsers from "../../assets/icons/sidewebusers.svg";
import SideAudit from "../../assets/icons/sideaudit.svg";
import SideSettings from "../../assets/icons/sidesettings.svg";
import categoryWise from "../../assets/icons/categoryWiseIcon.svg";
import { useDispatch, useSelector } from "react-redux";
import { changeIsShow } from "../../store/slices/sidebarShowSlice";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { adminDataState, unsetAdminData } from "../../store/slices/adminSlice";
// import { useTranslation } from "react-i18next";
// import i18n from "../../lang/i18n";

function getItem(label, key, icon, children, type) {
  return {
    key,
    icon: <img src={icon} />,
    children,
    label:
      key === "/admindum" || key === "/setdum" ? (
        label
      ) : (
        <Link to={key}>{label}</Link>
      ),
    type,
  };
}

const Sidebar = () => {
  // const { t } = useTranslation();

  const open = useSelector((store) => store.sidebarShow.isShow);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const adminData = useSelector(adminDataState);
  const onClose = () => {
    // setOpen(false);
    dispatch(changeIsShow(false));
  };
  const items = [
    getItem("Analytics", "/admin/dashboard", Dash),
    getItem(
      "Category wise ads",
      "/admin/analytics/category-wise-ads",
      categoryWise
    ),
    getItem("All Advertisements", "/admin/allAdvertisements", SideAds),
    getItem("Reported Ads", "/admin/reported", SideAds),
    getItem("Edited Ads", "/admin/editedads", SideAds),
    getItem("Administration", "/admin/adminstration/members", SideAdmin),
    getItem("All Web Users", "/admin/allWebUsers", SideWebUsers),
    getItem("Audit Log", "/admin/auditLog", SideAudit),
    getItem("Settings", "/setdum", SideSettings, [
      // getItem("Profile", "/admin/settings/profile"),
      getItem("Email Templates", "/admin/settings/emailTemplate"),
      getItem("Banner Image", "/admin/settings/bannerImage"),
    ]),
  ];
  const tempItems = {
    "Category Wise Ads": items[1],
    "Ad Reviewer": items[2],
    "Bad Ad Reviewer": items[3],
    "All Admins": items[4],
    "All Web Users": items[5],
    "Audit Log": items[6],
    Settings: items[7],
  };

  const GetItems = () => {
    if (adminData) {
      let menubars = [];
      let temp = Object.keys(tempItems);
      let controls = adminData?.Privileges?.split(",");
      console.log("temp", temp?.includes("Full Control"));
      if (controls?.includes("Full Control")) {
        menubars = items;
      } else {
        console.log("in else");
        controls?.forEach((items) => {
          if (temp?.includes(items)) {
            menubars.push(tempItems[items]);
          }
        });
      }

      return menubars;
    } else {
      HandleLogout();
    }
  };
  function HandleLogout() {
    localStorage.removeItem("admintoken");
    onClose();
    dispatch(unsetAdminData());
    navigate("/adminlogin");
  }
  return (
    <>
      <div className="sidebarWrapper">
        <div className="sidebarMain">
          <div className="logo">
            <img
              src={Logo}
              alt="logo"
              onClick={() => navigate("/admin/dashboard")}
              className="cursor-pointer"
            />
          </div>
          <Menu
            items={GetItems()}
            mode="inline"
            selectedKeys={[location.pathname]}
            // style={{ height: "98vh" }}
          ></Menu>
        </div>
      </div>
      <Drawer
        className="drawer"
        placement={"left"}
        closable={true}
        onClose={onClose}
        open={open}
        key={"left"}
        style={{ border: "none" }}
      >
        <div className="sidebarMain">
          <div style={{ textAlign: "center" }} className="logo">
            <img src={Logo} alt="logo" />
          </div>
          <Menu
            items={items}
            mode="inline"
            selectedKeys={[location.pathname]}
          ></Menu>
        </div>
      </Drawer>
    </>
  );
};

export default Sidebar;

// if (adminData?.Privileges === "Full Control") {
//   return items;
// } else if (adminData?.Privileges === "Category Wise Ads") {
//   return [items[1]];
// } else if (adminData?.Privileges === "Bad Ad Reviewer") {
//   return [items[3]];
// } else if (adminData?.Privileges === "Ad Reviewer") {
//   return [items[0], items[2]];
// } else if (adminData?.Privileges === "All Admins") {
//   return [items[items[4]]];
// } else if (adminData?.Privileges === "All Web Users") {
//   return [items[items[5]]];
// } else if (adminData?.Privileges === "Audit Log") {
//   return [items[items[6]]];
// } else if (adminData?.Privileges === "Settings") {
//   return [items[items[7]]];
// } else {
//   return [];
// }
