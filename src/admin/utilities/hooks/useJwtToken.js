import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const useJwtToken = () => {
  const [token, setToken] = useState();
  const navigate = useNavigate();
  const GetToken = () => {
    let token = JSON.parse(localStorage.getItem("token"));
    // console.log("tokennn", token);
  };

  const HandleLogout = () => {
    localStorage.removeItem("admintoken");
    navigate("/adminLogin");
  };

  return { GetToken, HandleLogout };
};

export default useJwtToken;
