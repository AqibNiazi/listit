import React, { useState } from "react";
import { FontAwesomeIcon, faPencil } from "@Asset"; // Import FontAwesomeIcon as per your project setup
import { Card, H2, Button, TextBox } from "@UI";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import { useSelector } from "react-redux";

const RenameModel = ({ closeModel }) => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const [renameSearch, setRenameSearch] = useState("");
  return (
    <Card className="mx-4 lg:max-w-xl rounded-md p-4" closeModel={closeModel}>
      <div className="flex justify-between border-b-2 border-grayish pb-4 mb-6">
        <div className="flex items-center">
          <FontAwesomeIcon icon={faPencil} className="w-4 h-4 xs:w-7 xs:h-7" />
          <div className={`${lang === "ar" ? "mr-2" : "ml-2"} flex flex-col`}>
            <H2 className="font-bold text-sm xs:text-lg sm:text-2xl">{t("rename_search")}</H2>
            <p className="text-xs xs:text-sm font-normal font-Montserrat">
              {t("edit_the_title_of_your_saved_searches")}
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col border-b-2 border-grayish pb-4 mb-6">
        {/*Add Bread crumbs here */}
        <p className="font-normal text-secondary text-xs xs:text-sm font-Montserrat mb-4">
          {t("motors_cars")}
        </p>
        <TextBox
          label={t("search_name")}
          className={`${lang === "ar" ? "text-left" : ""
            } text-right w-full rounded placeholder:text-gray-400 text-xs xs:text-md hover:border-gray-600`}
          type="email"
          name="useremail"
          id="useremail"
          placeholder={t("name_your_search")}
          value={renameSearch}
          onChange={(e) => setRenameSearch(e.target.value)}
          required
        />
      </div>
      <div
        className="flex justify-end pb-2"
        dir={lang === "ar" ? "ltr" : "rtl"}
      >
        <Button
          className="font-semibold max-w-max text-[10px] xs:text-sm sm:text-lg px-4 py-1 border border-secondary font-Montserrat rounded"
          onClick={closeModel}
        >
          {t("cancel")}
        </Button>
        <Button
          className={`${lang === "ar" ? "ml-2" : "mr-2"
            } font-semibold max-w-max  text-[10px] xs:text-sm sm:text-lg px-4 py-1 border border-primary bg-primary text-white rounded `}
        >
          {t("update_notifications")}
        </Button>
      </div>
    </Card>
  );
};

export default RenameModel;
