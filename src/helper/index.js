import toast from "react-hot-toast";
import moment from "moment";
import "moment/locale/ar";

const fetchSingleRecord = (data, value) => {
  const newObject = data?.filter(
    (field) => field.name.toLowerCase() === value.toLowerCase()
  );
  if (newObject && newObject.length > 0) {
    if (value.toLowerCase() === "year") {
      let value = moment(String(newObject[0]?.value)).format("YYYY");

      return { ...newObject[0], value, value_ar: value };
    } else {
      return newObject[0];
    }
  } else {
    return ""; // or handle the case where no matching record is found
  }
};

const HandleErrorMsg = (status, msg) => {
  if (status) {
    toast.success(msg);
  } else
    toast.error(
      msg?.response?.data?.message || msg?.message || "something went wrong"
    );
};

const useHandleUserLogout = () => {
  function Logout() {
    localStorage.clear();
  }

  return { Logout };
};
const numberWithCommas = (number) => {
  // Remove any decimal points and ensure the number is an integer
  const integerNumber = Math.round(number);

  // Format the integer number with commas
  return integerNumber.toLocaleString();
};

function matchIsNumeric(text) {
  return !isNaN(Number(text));
}

function getTranslatedValue(lang, data, type) {
  let typeValue = "";
  if (data) {
    if (lang !== "en") {
      let key = `${type}_${lang}`;
      typeValue = data?.[key];
    }
    if (typeValue === "") {
      typeValue = data?.[type];
    }
  }
  return typeValue;
}

function getTranslatedValueWithAr(lang, data, type) {
  let typeValue = "";
  if (data) {
    if (lang !== "en") {
      let langVal = lang.charAt(0).toUpperCase() + lang.slice(1);
      let key = `${type}${langVal}`;
      typeValue = data?.[key];
    }
    if (typeValue === "") {
      typeValue = data?.[type];
    }
  }
  return typeValue;
}
const TimeAgo = (lang, pastTime) => {
  moment.locale(lang);
  let momentTime = moment(pastTime).fromNow();
  moment.locale("en");
  return momentTime;
};
const TimeYear = (lang) => {
  moment.locale(lang);
  let momentTime = moment().format("YYYY");
  moment.locale("en");
  return momentTime;
};

const GetFormValues = (selectedData, AllData) => {
  console.log("values", selectedData, AllData);
};

const renderStaticHTML = (isMobile, lang, StaticDataObject) => {
  let backendHtmlString = "";
  if (isMobile) {
    backendHtmlString =
      lang === "ar"
        ? StaticDataObject?.mobileArabic
        : StaticDataObject?.mobileEnglish;
  } else {
    backendHtmlString =
      lang === "ar"
        ? StaticDataObject?.webArabic
        : StaticDataObject?.webEnglish;
  }
  return { __html: backendHtmlString };
};
export {
  matchIsNumeric,
  fetchSingleRecord,
  HandleErrorMsg,
  useHandleUserLogout,
  numberWithCommas,
  getTranslatedValue,
  getTranslatedValueWithAr,
  TimeAgo,
  TimeYear,
  GetFormValues,
  renderStaticHTML,
};
