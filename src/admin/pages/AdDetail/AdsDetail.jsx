import React, { useEffect, useState } from "react";
import "./adsdetail.css";
import Crousal from "../../components/AdsDetail/Crousal";
import { useParams } from "react-router-dom";
import {
  ApproveAd,
  DeleteAdCompletelyAPI,
  GetAdDetail,
} from "../../utilities/Generaic functions/apis/AdsApis";
import Avatar from "../../assets/icons/Avatar.png";

import toast from "react-hot-toast";
import ShowWhoReportedModal from "../../utilities/modals/ShowWhoReportedModal/ShowWhoReportedModal";
import { Loader } from "../../../components/UI";
import { Tooltip } from "antd";
import { useNavigate } from "react-router-dom";
import RejectionReasonModal from "../../utilities/modals/RejectionReasonModal";

const AdsDetail = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [pictures, setPictures] = useState([]);
  const [overview, setOverview] = useState([]);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [btnDeleteLoading, setBtnLoading] = useState(false);
  const [btnRejectLoading, setBtnRejectLoading] = useState(false);
  const [deletePermanatlyLoading, setDeletePermanatlyLoading] = useState(false);
  const [btnApproveLoading, setBtnApproveLoading] = useState(false);
  const [isRejectionReasonModalOpen, setRejectionReasonModalOpen] =
    useState(false);
  const navigate = useNavigate();

  const handleCancel = () => {
    setIsReportModalOpen(false);
  };
  const showModal = () => {
    setIsReportModalOpen(true);
  };
  useEffect(() => {
    GetSingleAd();
  }, []);
  async function GetSingleAd() {
    setLoading(true);
    let data = await GetAdDetail(id);
    if (data) {
      setResult(data.data[0]);
    }
    setLoading(false);
  }
  function GetTitle() {
    let title = null;
    result?.data?.forEach((items) => {
      if (items?.name === "Title") {
        title = items.value;
      }
    });
    if (title) {
      return title;
    }
  }
  useEffect(() => {
    GetImg();
  }, [result]);
  function GetImg() {
    let imgData = "";
    result?.data?.forEach((items) => {
      if (items?.name === "Add Pictures") {
        imgData = items.value;
      }
    });
    if (imgData) {
      if (Array.isArray(imgData)) {
        setPictures(imgData);
      } else {
        setPictures(imgData.split(","));
      }
    }
  }

  function GetItemOverview() {
    let overviewdata = [];
    result?.data.forEach((items) => {
      if (
        items?.name === "Interior Color" ||
        items?.name === "Regional Spec" ||
        items?.name === "Trim" ||
        items?.name === "Price"
      ) {
        overviewdata.push({ field: items?.name, value: items?.value });
      }
    });
    if (overviewdata?.length > 0) {
      return overviewdata;
    }
    return [];
  }

  function GetUserProfileData() {
    let profileinfo = {
      name: result?.created_by[0]?.name,
      phone: result?.created_by[0]?.phoneNumber,
      pic: result?.created_by[0]?.profilePicture || null,
      model: "",
    };
    result?.data.forEach((items) => {
      if (items?.name === "Make") {
        profileinfo.model = items?.value;
      }
    });
    return profileinfo;
  }

  function GetDesc() {
    let desc = "";
    result?.data?.forEach((item) => {
      if (item?.name === "Description") {
        desc = item?.value;
      }
    });
    if (desc) {
      return desc;
    }
    return "no description";
  }

  function GetAddtionalDetails() {
    let details = [];
    result?.data?.forEach((item) => {
      if (
        item?.name !== "Description" &&
        item?.name !== "Add Location" &&
        item?.name !== "Add Pictures" &&
        item?.name !== "ad_link" &&
        item?.name !== "meta_title" &&
        item?.name !== "meta_description" &&
        item?.name !== "img_alt_text"
      ) {
        details.push({ name: item?.name, value: item?.value });
      }
    });
    return details;
  }

  function GetLocation() {
    let location = "";
    result?.data?.forEach((item) => {
      if (item?.name === "Add Location") {
        location = item?.value?.split("_")[0];
      }
    });
    if (location) {
      return location;
    }
    return "no location";
  }

  function GetButtons() {
    if (
      result?.Reports &&
      result?.Reports?.length > 0 &&
      result?.status !== "Deleted" &&
      result?.status !== "Expired" &&
      result?.status !== "Pending"
    ) {
      return (
        <>
          <button className="btnbad" onClick={() => showModal()}>
            View Report
          </button>

          <button
            className="btnred flex justify-center items-center"
            onClick={HandleDeleteAd}
          >
            {btnDeleteLoading ? (
              <Loader width={25} height={25} color={"white"} />
            ) : (
              "Delete"
            )}
          </button>
        </>
      );
    }
    if (
      (result?.Reports &&
        result?.Reports?.length > 0 &&
        result?.status === "Deleted") ||
      result?.status === "Expired"
    ) {
      return (
        <>
          <button className="btnbad" onClick={() => showModal()}>
            View Report
          </button>
          {/* <button className="btngreen" onClick={() => HandleApproveAd()}>
            {btnApproveLoading ? (
              <Loader width={25} height={25} color={"white"} />
            ) : (
              "Activate"
            )}
          </button> */}
          <button className="btnred" onClick={HandleDeletePermanantlyAd}>
            {deletePermanatlyLoading ? (
              <Loader width={25} height={25} color={"white"} />
            ) : (
              "Delete Permanantly"
            )}
          </button>
        </>
      );
    }

    if (result?.status === "Pending") {
      return (
        <>
          <button className="btngreen" onClick={HandleApproveAd}>
            {btnApproveLoading ? (
              <Loader width={25} height={25} color={"white"} />
            ) : (
              "Approve"
            )}
          </button>
          <button
            className="btnred flex justify-center items-center"
            onClick={() => setRejectionReasonModalOpen(true)}
          >
            Reject
          </button>
        </>
      );
    } else if (result?.status === "Deleted" || result?.status === "Expired") {
      return (
        <>
          {/* <button className="btngreen" onClick={() => HandleApproveAd()}>
            {btnApproveLoading ? (
              <Loader width={25} height={25} color={"white"} />
            ) : (
              "Activate"
            )}
          </button> */}
          <button className="btnred" onClick={HandleDeletePermanantlyAd}>
            {deletePermanatlyLoading ? (
              <Loader width={25} height={25} color={"white"} />
            ) : (
              "Delete Permanantly"
            )}
          </button>
        </>
      );
    }
    // else if (result?.status === "bad") {
    //   return (
    //     <>
    //       <button className="btnbad" onClick={() => showModal()}>
    //         View Report
    //       </button>
    //       <button
    //         className="btnred flex justify-center items-center"
    //         onClick={HandleDeleteAd}
    //       >
    //         {btnDeleteLoading ? (
    //           <Loader width={25} height={25} color={"white"} />
    //         ) : (
    //           "Delete"
    //         )}
    //       </button>
    //     </>
    //   );
    // }
    else if (result?.status === "Rejected") {
      return (
        <>
          <button className="btngreen" onClick={HandleApproveAd}>
            {btnApproveLoading ? (
              <Loader width={25} height={25} color={"white"} />
            ) : (
              "Activate"
            )}
          </button>
          <button
            className="btnred flex justify-center items-center"
            onClick={HandleDeleteAd}
          >
            {btnDeleteLoading ? (
              <Loader width={25} height={25} color={"white"} />
            ) : (
              "Delete"
            )}
          </button>
        </>
      );
    } else if (result?.status === "Active") {
      return (
        <button
          className="btnred flex justify-center items-center"
          onClick={HandleDeleteAd}
        >
          {btnDeleteLoading ? (
            <Loader width={25} height={25} color={"white"} />
          ) : (
            "Delete"
          )}
        </button>
      );
    }
  }

  async function HandleApproveAd() {
    if (
      btnApproveLoading ||
      btnRejectLoading ||
      btnDeleteLoading ||
      deletePermanatlyLoading
    )
      return;
    setBtnApproveLoading(true);
    let id = result?._id;
    let bodydata = {
      data: {
        status: "Active",
      },
    };
    let data = await ApproveAd(id, bodydata);
    setBtnApproveLoading(false);

    if (data) {
      toast.success(data?.message || "updated");
      GetSingleAd();
    }
  }
  async function HandleDeleteAd() {
    if (
      btnApproveLoading ||
      btnRejectLoading ||
      btnDeleteLoading ||
      deletePermanatlyLoading
    )
      return;

    setBtnLoading(true);
    let id = result?._id;
    let bodydata = {
      data: {
        status: "Deleted",
      },
    };
    let data = await ApproveAd(id, bodydata);
    setBtnLoading(false);

    if (data) {
      toast.success(data?.message || "updated");
      GetSingleAd();
    }
  }

  const HandleDeletePermanantlyAd = async () => {
    if (
      btnApproveLoading ||
      btnRejectLoading ||
      btnDeleteLoading ||
      deletePermanatlyLoading
    )
      return;

    setDeletePermanatlyLoading(true);
    let data = await DeleteAdCompletelyAPI(result?._id);
    if (data) {
      toast.success(data?.message || "updated");
      navigate("/admin/allAdvertisements");
    }
    setDeletePermanatlyLoading(false);
  };

  async function HandleRejectAd(rejectFormValues) {
    if (
      btnApproveLoading ||
      btnRejectLoading ||
      btnDeleteLoading ||
      deletePermanatlyLoading
    )
      return;

    setBtnRejectLoading(true);
    let id = result?._id;
    let bodydata = {
      data: {
        status: "Rejected",
        ...rejectFormValues,
      },
    };
    let data = await ApproveAd(id, bodydata);
    setBtnRejectLoading(false);

    if (data) {
      toast.success(data?.message || "updated");
      GetSingleAd();
      setRejectionReasonModalOpen(false);
    }
  }

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          height: "60vh",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Loader width={50} height={50} />
      </div>
    );
  }
  return (
    <div className="adsDetailWrapper">
      <div className="rightContainerhead">
        <h1>Ads Detail</h1>
      </div>
      <div className="adsDetailbelow">
        <div className="adsDetailHeader">
          <Tooltip placement="bottom" title={GetTitle()}>
            <span className="adsDetailInfo">
              {GetTitle()?.length > 100
                ? GetTitle()?.substring(0, 101) + "..."
                : GetTitle()}
            </span>
          </Tooltip>
          <div className="adsDetailsBtnsWrapper">{GetButtons()}</div>
        </div>
        <div className="crousalWrapper">
          <Crousal imgArr={pictures} />
        </div>
        <div className="itemsOverview">
          <h2 className="adDetailOverviewHead">Item overview</h2>
          <div className="overviewWrapper">
            {GetItemOverview()?.map((items) => {
              return (
                <div className="itemOverviewsingle">
                  <span className="itemOverviewName">{items?.field}</span>
                  <span className="itemOverviewValue">{items?.value}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="adDetailUserInfoWrapper">
          <h2 className="adDetailOverviewHead">Posted by</h2>
          <div className="adDetailuserinfoMain">
            <div className="userinfo">
              <div className="userInfoPic">
                <img src={GetUserProfileData()?.pic || Avatar} alt="no pic" />
              </div>
              <div className="userInfodata">
                <div className="userInfoName">{GetUserProfileData()?.name}</div>
                <div className="userInfodealer">Dealer</div>
              </div>
            </div>
            {GetUserProfileData()?.phone && (
              <div className="userInfoNumber">
                {GetUserProfileData()?.phone}
              </div>
            )}
            {GetUserProfileData()?.model && (
              <div className="userInfoModel">{GetUserProfileData()?.model}</div>
            )}
          </div>
        </div>
        <div className="adDetailDescWrapper">
          <h2 className="adDetailOverviewHead">Description</h2>

          <div className="adDetailsDesc">
            <p>{GetDesc()}</p>
          </div>
        </div>
        <div className="addtionalDetailsWrapper">
          <h2 className="adDetailOverviewHead">Addtional Details</h2>
          <div className="addtionalDetailsValuesMain">
            {GetAddtionalDetails()?.map(
              (item) =>
                item?.name !== "Title" &&
                item?.name !== "Add Pictures" &&
                item?.name !== "Phone Number" && (
                  <div className="addtionDetailValuesSingle">
                    <p>{item?.name}</p>
                    <p className="adsdetailsValues">
                      {String(item?.value)?.length > 0 ? item?.value : "----"}
                    </p>
                  </div>
                )
            )}
          </div>
        </div>
        <div className="adDetailLocationWapper">
          <h2 className="adDetailOverviewHead">Ad Location</h2>
          <p>{GetLocation()}</p>
        </div>
      </div>

      {isReportModalOpen && (
        <ShowWhoReportedModal
          handleCancel={handleCancel}
          showModal={isReportModalOpen}
          id={id}
        />
      )}

      {isRejectionReasonModalOpen && (
        <RejectionReasonModal
          openState={isRejectionReasonModalOpen}
          modalFunc={setRejectionReasonModalOpen}
          HandleRejectAd={HandleRejectAd}
          btnRejectLoading={btnRejectLoading}
        />
      )}
    </div>
  );
};

export default AdsDetail;
