import "./showprofile.css";
import Avatar from "../../../assets/icons/newAvatar.svg";

const ShowProfile = () => {
  return (
    <div className="profileFormContainer">
      <div className="profileImgWrapper">
        <img src={Avatar} />
      </div>
      <div className="profileInfoItem">
        <span className="profileheading">Name:</span>
        <span className="profileinfo">Hamza Latif</span>
      </div>
      <div className="profileInfoItem">
        <span className="profileheading">Username:</span>
        <span className="profileinfo">@hamza</span>
      </div>
      <div className="profileInfoItem">
        <span className="profileheading">Email:</span>
        <span className="profileinfo">hamza@gmail.com</span>
      </div>
      <div className="profileInfoItem">
        <span className="profileheading">Role:</span>
        <span className="profileinfo">Sales</span>
      </div>
    </div>
  );
};

export default ShowProfile;
