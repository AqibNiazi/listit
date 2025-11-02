import "./dashboard.css";
import dashcar from "../../assets/icons/dashcar.svg";
import { useEffect, useState } from "react";
import { GetDashboard } from "../../utilities/Generaic functions/apis/dashboardApi";
import { GetAds } from "../../utilities/Generaic functions/apis/AdsApis";
import { Loader } from "../../../components/UI";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSelectedAd } from "../../store/slices/AdsSlice/selectedAdCategorySlice";

const Dashboard = () => {
  const [dashboardData, setDashboard] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  useEffect(() => {
    GetDashboardData();
  }, []);
  async function GetDashboardData() {
    setLoading(true);
    let data = await GetAds("all");
    if (data) {
      setDashboard(data?.counts);
    }
    setLoading(false);
  }
  function GetCardColorClass(cardname) {
    if (cardname === "All") {
      return "AllColor";
    } else if (cardname === "Active") {
      return "Active";
    } else if (cardname === "Pending") {
      return "Pending";
    } else if (cardname === "bad") {
      return "Reported";
    } else if (cardname === "Deleted") {
      return "Deleted";
    } else {
      return "Expired";
    }
  }

  const HandleDashboardCardClick = (category) => {
    if (!category) return;
    dispatch(setSelectedAd(category?.toLowerCase()));
    navigate("/admin/allAdvertisements");
  };
  return (
    <div className="dashboardMain">
      <div className="rightContainerhead">
        <h1>Dashboard</h1>
      </div>
      <div className="rightContainerbelow dashboardbelow">
        {!loading ? (
          dashboardData?.length > 0 ? (
            dashboardData?.map((item, index) => (
              <div
                className={
                  "dashboardcard cursor-pointer" +
                  " " +
                  GetCardColorClass(item?._id)
                }
                key={index}
                onClick={() => HandleDashboardCardClick(item?._id)}
              >
                <img src={dashcar} alt="car icon" />
                <span className="dashboardNumber">{item?.count}</span>
                <span className="dashboardText whitespace-nowrap">
                  {item?._id + " Ads"}
                </span>
              </div>
            ))
          ) : (
            <div className="flex justify-center items-center h-[60vh] w-[75vw]">
              <h1 className="text-gray-400 text-lg">No Data</h1>
            </div>
          )
        ) : (
          <div className="flex h-[60vh] justify-center items-center w-[75vw]">
            <Loader width={40} height={40} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
