import React from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { confirmIcon } from "@Asset";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import toast from "react-hot-toast";
import { HandleErrorMsg } from "@helper";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
import { useSelector } from "react-redux";

const DeleteMessagePermission = ({
  isOpen,
  actionType,
  handleConfirm,
  handleBlockToid,
  handleCancel,
  setBlockStatusFun,
  getSideChats,
  setSelectedChat,
  SetAllBlockInfoState,
  actionStatus,
  SetisOpen,
  blockIds,
  SetActionStatus,
  startChat,
  actionDeleteMyad,
  setIsModalOpen,
  setActionDeleteMyad,
  HandleDeleteAds,
}) => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const handleConfirmAction = () => {
    handleConfirm(actionType);
    if (actionType === t("block")) {
      handleBlockFun(handleBlockToid);
    }
    if (actionType === t("unblock")) {
      handleUnBlockFun(handleBlockToid);
    }
    if (actionType === t("delete")) {
      handleDeleteFun(handleBlockToid);
    }
  };

  const handleCancelAction = () => {
    if (actionType) {
      handleCancel();
    }
    if (actionDeleteMyad) {
      setIsModalOpen(false);
    }
    if (actionStatus) {
      SetisOpen(false);
      // setIsModalOpen(false);
    }
  };

  //Delete user function is start from here
  const handleDeleteFun = async (chatSpc) => {
    const token = localStorage.getItem("token"); // Replace
    // console.log(" i am block fun", chatSpc)
    const deletedata = {
      to: chatSpc?.to,
      refid: chatSpc?.refid,
    };

    try {
      const res = await clientBaseURL.delete(clientEndPoints.deleteUser, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: deletedata,
      });
      if (res.status >= 200 && res.status < 300) {
        toast.success(res?.data?.message);
        await getSideChats();
        setSelectedChat("");
      }
    } catch (error) {
      HandleErrorMsg("", error);
    }
  };
  //Delete user function is start end here

  // Unblock user function api call is from here

  const handleUnBlockFun = async (chatSpc) => {
    const token = localStorage.getItem("token"); // Replace
    // console.log(" i am block fun", chatSpc)
    const blockdata = {
      Id: chatSpc?.to,
      IsBlock: false,
    };

    try {
      const res = await clientBaseURL.post(
        clientEndPoints.blockUser,
        blockdata,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.status >= 200 && res.status < 300) {
        toast.success(res?.data?.message);

        const resp = await clientBaseURL.get(
          `${clientEndPoints.GETSpecificChat}?refid=${chatSpc?.refid}&to=${chatSpc?.to}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (resp.status >= 200 && res.status < 300) {
          setBlockStatusFun(resp?.data?.blockInfo?.status);
          SetAllBlockInfoState(resp?.data?.blockInfo?.blocked_by);
        }
      }
    } catch (error) {
      HandleErrorMsg("", error);
    }
  };

  const handleUnBlockFun2 = async (blockIds) => {
    const token = localStorage.getItem("token"); // Replace
    // console.log(" i am block fun", chatSpc)
    const blockdata = {
      Id: blockIds?.to,
      IsBlock: false,
    };

    try {
      const res = await clientBaseURL.post(
        clientEndPoints.blockUser,
        blockdata,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.status >= 200 && res.status < 300) {
        toast.success(res?.data?.message);
        const resp = await clientBaseURL.get(
          `${clientEndPoints.GETSpecificChat}?refid=${blockIds?.refid}&to=${blockIds?.to}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (resp.status >= 200 && res.status < 300) {
          SetisOpen(false);
          SetActionStatus(resp?.data?.blockInfo?.blocked_by);
          await startChat();
        }
      }
    } catch (error) {
      HandleErrorMsg("", error);
    }
  };
  // Unblock2 user function api call is end here

  // block user function api call is from here
  const handleBlockFun = async (chatSpc) => {
    const token = localStorage.getItem("token"); // Replace
    // console.log(" i am block fun", chatSpc)
    const blockdata = {
      Id: chatSpc?.to,
      IsBlock: true,
    };

    try {
      const res = await clientBaseURL.post(
        clientEndPoints.blockUser,
        blockdata,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (res.status >= 200 && res.status < 300) {
        toast.success(res?.data?.message);

        const resp = await clientBaseURL?.get(
          `${clientEndPoints?.GETSpecificChat}?refid=${chatSpc?.refid}&to=${chatSpc?.to}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (resp.status >= 200 && res.status < 300) {
          setBlockStatusFun(resp?.data?.blockInfo?.status);
          SetAllBlockInfoState(resp?.data?.blockInfo?.blocked_by);
          // SetAllBlockInfoState(resp?.data?.blockInfo?.blocked_by);
        }
      }
    } catch (error) {
      HandleErrorMsg("", error);
    }
  };
  // block user function api call is end here

  return (
    <Dialog
      open={isOpen}
      onClose={handleCancelAction}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <div className="flex justify-center">
        <img src={confirmIcon} alt="confirm icon" className="w-10 h-10 mt-5" />
      </div>
      <DialogTitle
        id="alert-dialog-title"
        className="text-center font-extrabold"
      >
        {t("confirm")}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          {actionType === t("delete") ? (
            <p dir={lang === "ar" ? "rtl" : "ltr"}>
              {" "}
              {t("are_you_sure_you_want_to")} {actionType?.toLowerCase()}{" "}
              {t("this_chat?")}
            </p>
          ) : actionStatus === "you" ? (
            <p dir={lang === "ar" ? "rtl" : "ltr"}>
              {" "}
              {t("you_are_blocked_by_this_user")}
            </p>
          ) : actionDeleteMyad === "deleteMyad" ? (
            <p dir={lang === "ar" ? "rtl" : "ltr"}>
              {" "}
              {t("are_you_sure_you_want_to")} {t("delete")} {t("this_ad")}
            </p>
          ) : (
            <p dir={lang === "ar" ? "rtl" : "ltr"}>
              {" "}
              {t("are_you_sure_you_want_to")}{" "}
              {actionType?.toLowerCase() || t("unblock")} {t("this_user?")}
            </p>
          )}
          {/* <p>delete i am here</p> */}

          {/* {actionType === "Delete" ? (
            <p> {t("chat_sure_to_delete")}</p>
          ) : actionStatus === "you" ? (
            <p>{t("block_user")}</p>
          ) : (
            <p>{t("block_user")}</p>
          )} */}
        </DialogContentText>
      </DialogContent>
      <DialogActions className="flex justify-center">
        {actionType ? (
          <button
            onClick={handleConfirmAction}
            className="w-[102px] text-white bg-primary border-white border-2 hover:bg-white hover:text-primary hover:border-primary py-1 px-3 rounded-lg"
            autoFocus
          >
            {actionType}
            {/* {t("yes_block")} */}
          </button>
        ) : null}
        {actionStatus === "me" ? (
          <button
            onClick={() => handleUnBlockFun2(blockIds)}
            className="w-auto text-white bg-primary border-white border-2 hover:bg-white hover:text-primary hover:border-primary py-1 px-3 rounded-lg"
            autoFocus
          >
            {t("unblock")}
          </button>
        ) : null}

        {actionStatus === "you" ? (
          <div className="w-full border text-center  border-none">
            <button
              onClick={handleCancelAction}
              className="w-[70px] text-white bg-danger border-white border-2 hover:bg-white hover:text-danger hover:border-danger py-1 px-3  rounded-lg"
            >
              {t("okay")}
            </button>
          </div>
        ) : (
          ""
        )}
        {!actionType && actionStatus === "me" ? (
          <button
            onClick={handleCancelAction}
            className="w-[80px] text-white bg-danger border-white border-2 hover:bg-white hover:text-danger hover:border-danger py-1 px-3  rounded-lg"
          >
            {t("cancel")}
          </button>
        ) : null}

        {actionType ? (
          <button
            onClick={handleCancelAction}
            className="w-[80px] text-white bg-danger border-white border-2 hover:bg-white hover:text-danger hover:border-danger py-1 px-3  rounded-lg"
          >
            {t("cancel")}
          </button>
        ) : null}
        {actionDeleteMyad === "deleteMyad" ? (
          <div className="flex gap-4" dir={lang === "ar" ? "ltr" : "rtl"}>
            <button
              onClick={HandleDeleteAds}
              className="w-[70px] text-white bg-danger border-white border-2 hover:bg-white hover:text-danger hover:border-danger py-1 px-2 rounded-lg"
            >
              {t("delete")}
            </button>
            <button
              onClick={handleCancelAction}
              className="w-[70px] text-black bg-white border-tertiary border-2 hover:bg-white hover:text-danger hover:border-danger py-1 px-2  rounded-lg"
            >
              {t("cancel")}
            </button>
          </div>
        ) : null}
      </DialogActions>
    </Dialog>
  );
};

export default DeleteMessagePermission;
