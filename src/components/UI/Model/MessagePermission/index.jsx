import React from "react";
import { Dialog, DialogActions, DialogContent } from "@mui/material";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
import { useSelector } from "react-redux";

const MessagePermission = ({ open, handleClose, handleConfirmation }) => {
  const { t } = useTranslate();
  const lang = useSelector(languageState);

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <h1
        className={`${
          lang === "ar" ? "pr-3 text-right" : "text-left"
        } pt-4 pl-2 font-bold text-xl`}
        id="alert-dialog-title"
      >
        {t("confirmation")}
      </h1>
      <DialogContent>
        <h1 id="alert-dialog-description">{t("sure_send_msg")}</h1>
      </DialogContent>
      <DialogActions>
        <button
          onClick={handleConfirmation}
          className="text-primary  hover:bg-lightPrimary p-3"
          autoFocus
        >
          {t("yes")}
        </button>
        <button
          onClick={handleClose}
          className="text-primary hover:bg-lightPrimary p-3"
        >
          {t("no")}
        </button>
      </DialogActions>
    </Dialog>
  );
};

export default MessagePermission;
