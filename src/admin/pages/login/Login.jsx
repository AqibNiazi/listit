import React, { useEffect, useState } from "react";
import "./login.css";
import logo from "../../assets/icons/logo.svg";
import { Button, Modal, Input, Select, Switch, Form } from "antd";
import car from "../../assets/icons/car.png";
import { AdminLogin } from "../../utilities/Generaic functions/apis/Auth";
import { useNavigate } from "react-router-dom";
import { AdminToken } from "../../utilities/Generaic functions/GetAdminToken";
import { setAdminData } from "../../store/slices/adminSlice";
import { useDispatch } from "react-redux";

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const onFinish = async (values) => {
    setIsLoading(true);
    const result = await AdminLogin(values);
    if (result) {
      dispatch(setAdminData(result?.user));
      localStorage.setItem("admintoken", JSON.stringify(result.token));
      navigate("/admin/dashboard");
    }
    setIsLoading(false);
  };
  const emailValidationRule = {
    type: "email",
    message: "Please enter a valid email address",
  };
  useEffect(() => {
    let token = AdminToken();
    if (token) {
      navigate("/admin/dashboard");
    } else {
      return;
    }
  }, []);
  return (
    <Form onFinish={onFinish} layout="vertical">
      <div className="AuthMain">
        <div className="authMainLeft">
          <div className="authformWrapper">
            <div className="AuthlogoWrapper">
              <img src={logo} alt="logo" />
            </div>
            <h3 className="authText">Login</h3>
            <div className="authForm">
              <div className="authformitem">
                <Form.Item
                  name="email"
                  label={<span className="authLabel">Email Address</span>}
                  rules={[
                    {
                      required: true,
                      message: "Email is required",
                    },
                    emailValidationRule,
                  ]}
                  style={{ width: "100%" }}
                >
                  <Input placeholder="Enter Email" />
                </Form.Item>
              </div>
              <div className="authformitem">
                <Form.Item
                  name="password"
                  label={<span className="authLabel">Password</span>}
                  rules={[
                    {
                      required: true,
                      message: "password is required",
                    },
                  ]}
                  style={{ width: "100%" }}
                >
                  <Input.Password placeholder="Password" />
                </Form.Item>
              </div>
              <div className="AuthBtn">
                <Button htmlType="submit">
                  {isLoading ? "wait..." : "Login"}
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="authMainRight">
          <img src={car} alt="car" />
        </div>
      </div>
    </Form>
  );
};

export default Login;
