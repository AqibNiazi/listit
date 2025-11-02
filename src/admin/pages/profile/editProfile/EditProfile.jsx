import "./editprofile.css";
import Avatar from "../../../assets/icons/newAvatar.svg";
import { Form, Select } from "antd";

const EditProfile = () => {
  return (
    <Form>
      <div className="profileFormContainer">
        <div className="profileImgWrapper">
          <img src={Avatar} />
        </div>
        <div className="profileInfoItem">
          <span className="profileheading">Name:</span>
          <div className="editprofileusername">
            <Form.Item style={{ width: "50%" }}>
              <input
                className="profileinfo editnames"
                placeholder="firstName"
              />
            </Form.Item>
            <Form.Item style={{ width: "50%" }}>
              <input className="profileinfo editnames" placeholder="lastname" />
            </Form.Item>
          </div>
        </div>
        <div className="profileInfoItem">
          <span className="profileheading">Username:</span>
          <div className="editProfileItemMain">
            <Form.Item style={{ width: "100%" }}>
              <input className="profileinfo" placeholder="username" />
            </Form.Item>
          </div>
        </div>
        <div className="profileInfoItem">
          <span className="profileheading">Email:</span>
          <div className="editProfileItemMain">
            <Form.Item style={{ width: "100%" }}>
              <input className="profileinfo" placeholder="email" />
            </Form.Item>
          </div>
        </div>
        <div className="profileInfoItem">
          <span className="profileheading">Role:</span>
          <div className="editProfileItemMain">
            <Form.Item style={{ width: "100%" }}>
              <Select
                className="profileinfo"
                style={{
                  background: "rgba(163, 182, 21, 0.065)",
                  padding: "10px 18px",
                }}
                options={[{ label: "sales", value: "sales" }]}
              />
            </Form.Item>
          </div>
        </div>
      </div>
    </Form>
  );
};

export default EditProfile;
