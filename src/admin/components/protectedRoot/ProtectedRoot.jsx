import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "./protected.css";
import Sidebar from "../sidebar/Sidebar";
import { Col, Row } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { changeIsShow } from "../../store/slices/sidebarShowSlice";
import { useDispatch, useSelector } from "react-redux";
// import i18n from "../../lang/i18n";
import useJwtToken from "../../utilities/hooks/useJwtToken";
import profileAvatar from "../../assets/icons/newAvatar.svg";
import { AdminToken } from "../../utilities/Generaic functions/GetAdminToken";
import { adminDataState, unsetAdminData } from "../../store/slices/adminSlice";
import logouticon from "../../assets/icons/Logout.svg";

const ProtectedRoot = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const adminData = useSelector(adminDataState);

  const changeAlignment = useSelector((store) => store.languageSlice.language);
  function OpenSidebar() {
    dispatch(changeIsShow(true));
  }
  function HandleLogout() {
    localStorage.removeItem("admintoken");
    dispatch(unsetAdminData());
    navigate("/adminlogin");
  }
  useEffect(() => {
    let token = AdminToken();
    if (token || adminData) {
      return;
    } else {
      HandleLogout();
      return;
    }
  }, []);
  return (
    <Row className="layoutMain">
      <Col xs={0} md={4} className="sidebarCol">
        <Sidebar />
      </Col>
      <Col xs={23} lg={23} xl={20} className="layoutRight">
        <div className="header">
          <MenuOutlined className="hamburgerIcon" onClick={OpenSidebar} />
          <div className="profile">
            <img src={profileAvatar} alt="profile" />
            <span>{adminData?.Name}</span>
            <div className="logoutBtn" onClick={() => HandleLogout()}>
              <img src={logouticon} alt="logout" />
              Logout
            </div>
          </div>
        </div>
        <Outlet />
      </Col>
    </Row>
  );
};

export default ProtectedRoot;
