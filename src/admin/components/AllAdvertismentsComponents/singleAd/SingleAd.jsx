import React, { useEffect, useState } from "react";
import "./singlead.css";
import Clock from "../../../assets/icons/clock.svg";
import Car from "../../../assets/icons/adsCar.png";
import { Button, Popover } from "antd";
import Dots from "../../../assets/icons/dots.svg";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import flag from "../../../assets/icons/flag.svg";
import ShowWhoReportedModal from "../../../utilities/modals/ShowWhoReportedModal/ShowWhoReportedModal";
import NoImage from "../../../assets/icons/noimage.svg";
import { toast } from "react-hot-toast";
import { ApproveAd } from "../../../utilities/Generaic functions/apis/AdsApis";
import { Loader } from "../../../../components/UI";
import { setEditdata } from "../../../store/slices/AdsSlice/EditDataSlice";
import { useDispatch } from "react-redux";

const SingleAd = ({ adsData }) => {
  const navigate = useNavigate();
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [btnApproveLoading, setBtnApproveLoading] = useState(false);
  const [btnRejectLoading, setBtnRejectLoading] = useState(false);
  const dispatch = useDispatch();

  function ViewDetailsOfAd() {
    navigate(`/admin/allAdvertisements/${adsData?._id}`);
  }
  function GetImg() {
    let imgData = null;
    adsData?.data?.forEach((items) => {
      if (items?.name === "Add Pictures") {
        imgData = items?.value;
      }
    });

    if (imgData) {
      if (Array.isArray(imgData)) {
        return imgData[0];
      } else {
        return imgData?.split(",")[0];
      }
    } else {
      return NoImage;
    }
  }
  function GetTitle() {
    let title = null;
    adsData?.data?.forEach((items) => {
      if (items?.name === "Title") {
        title = items?.value;
      }
    });
    if (title) {
      return title?.length > 100 ? title?.substring(0, 101) + "...." : title;
    }
  }

  function AdStatusClass(status) {
    if (status === "Active") {
      return "singleAdStatus active";
    } else if (status === "Pending") {
      return "singleAdStatus undereview";
    } else {
      return "singleAdStatus expired";
    }
  }
  function GetModel() {
    let model = null;
    adsData?.data?.forEach((items) => {
      if (items?.name === "Make") {
        model = items?.value;
      }
    });
    if (model) {
      return model;
    } else {
      return "unknown model";
    }
  }

  function GetAdExpiry() {
    let expiry = null;

    if (adsData?.status === "Active") {
      expiry = adsData?.expired_at;
    }

    if (!expiry) {
      return null;
    }
    var currentDate = moment();
    var futureDate = moment(expiry);
    var differenceInDays = futureDate?.diff(currentDate, "days");
    return differenceInDays || null;
  }

  function GetCreatedAt() {
    let createddate = null;

    createddate = adsData?.updated_at;

    if (!createddate) {
      return null;
    }
    var currentDate = moment(createddate).format("MMM D");

    return currentDate || null;
  }

  function GetCreatedAtTime() {
    let createddate = null;

    createddate = adsData?.created_at;

    if (!createddate) {
      return null;
    }
    var currentDate = moment(createddate).format("h:mm A");

    return currentDate || null;
  }

  const handleCancel = () => {
    setIsReportModalOpen(false);
  };
  const showModal = () => {
    setIsReportModalOpen(true);
  };

  async function HandleApproveAd() {
    if (btnApproveLoading || btnRejectLoading) return;

    setBtnApproveLoading(true);
    let id = adsData?._id;
    let bodydata = {
      data: {
        status: "Active",
      },
    };
    let data = await ApproveAd(id, bodydata);
    setBtnApproveLoading(false);

    if (data) {
      toast.success(data?.message || "updated");
    }
  }
  async function HandleRejectAd() {
    if (btnApproveLoading || btnRejectLoading) return;

    setBtnRejectLoading(true);
    let id = adsData?._id;
    let bodydata = {
      data: {
        status: "Rejected",
      },
    };
    let data = await ApproveAd(id, bodydata);
    setBtnRejectLoading(false);

    if (data) {
      toast.success(data?.message || "updated");
      // GetSingleAd();
    }
  }

  function EditAd() {
    dispatch(setEditdata(adsData));
    navigate(`/admin/edited/${adsData?._id}`);
  }

  function GetContent(status) {
    if (status === "Pending") {
      return (
        <div className="adsPopup">
          <span className="adsPopupItem" onClick={HandleApproveAd}>
            {btnApproveLoading ? (
              <Loader width={15} height={15} />
            ) : (
              <img src={Clock} alt="Approve Ad" />
            )}
            Approve Ad
          </span>
          <span className="adsPopupItem" onClick={HandleRejectAd}>
            {btnRejectLoading ? (
              <Loader width={15} height={15} />
            ) : (
              <img src={Clock} alt="Disapprove ad" />
            )}
            Disapprove ad
          </span>
          <span className="adsPopupItem" onClick={() => ViewDetailsOfAd()}>
            <img src={Clock} alt="View Detail" />
            View Detail
          </span>
          <span className="adsPopupItem" onClick={() => EditAd()}>
            <img src={Clock} alt="Edit Ad" />
            Edit Ad
          </span>
        </div>
      );
    } else {
      return (
        <div className="adsPopup">
          <span className="adsPopupItem" onClick={() => ViewDetailsOfAd()}>
            <img src={Clock} alt="clock" />
            View Detail
          </span>
          <span className="adsPopupItem" onClick={() => EditAd()}>
            <img src={Clock} alt="Edit Ad" />
            Edit Ad
          </span>
        </div>
      );
    }
  }
  return (
    <>
      <div className="singleadWrapper">
        <div className="singleAdleft">
          <div
            className="singleAdImgMain cursor-pointer"
            onClick={() => navigate(`/admin/allAdvertisements/${adsData?._id}`)}
          >
            <img src={GetImg()} alt={"Vehicles"} />
          </div>
          <div className="singleAdInfoMain">
            <div className={AdStatusClass(adsData?.status)}>
              {adsData?.status}
            </div>
            <div className="singleAdname">{GetTitle()}</div>
            <div className="singleAdMisc">
              <div className="singleAdtype">{GetModel()}</div>
              {GetCreatedAt() && (
                <div className="singleAddate">
                  Last Updated: {GetCreatedAt()}
                </div>
              )}
            </div>
            <div className="singleAdTimeWrapper">
              {GetCreatedAtTime() && (
                <div className="singleAdActiveTime adsTime">
                  <img src={Clock} alt="clock" />
                  <span>Ad Activated: {GetCreatedAtTime()}</span>
                </div>
              )}
              {GetAdExpiry() && (
                <div className="singleAdexpiredTime adsTime">
                  <img src={Clock} alt="clock" />

                  <span>Ad expire in {GetAdExpiry()} days</span>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="singleAdright">
          <div>
            {adsData?.editApproval && (
              <span className="text-[#D11818]">edit approval</span>
            )}
          </div>

          {adsData?.Reports?.length > 0 && (
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => showModal()}
            >
              <img src={flag} alt="flag" />
              <span className="text-[#D11818]">reported</span>
            </div>
          )}
          <Popover
            placement="left"
            content={GetContent(adsData?.status)}
            trigger="click"
          >
            <img src={Dots} alt="dots" style={{ cursor: "pointer" }} />
          </Popover>
        </div>
      </div>

      {isReportModalOpen && (
        <ShowWhoReportedModal
          handleCancel={handleCancel}
          showModal={isReportModalOpen}
          id={adsData?._id}
        />
      )}
    </>
  );
};

export default SingleAd;
