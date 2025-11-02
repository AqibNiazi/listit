import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Wrapper from "@components/Ads/UI/Wrapper";
import { H1, Logo, Button, Container } from "@UI";
import { useDispatch, useSelector } from "react-redux";
import { fetchCustomFields } from "@store/customFieldSlice";
import { setAdsDetails } from "@store/adsSlice";
import { Form, DatePicker, Input, Select, Checkbox } from "antd";
import { faCamera, cross, FontAwesomeIcon } from "@Asset";
import { RotatingLines } from "react-loader-spinner";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import SummaryTable from "../../UI/SummaryTable";
// import Checkbox from "@mui/joy/Checkbox";
import * as Yup from "yup";
import AutoComplete from "@utilities/maps/AutoComplete";
import { GetAdsLocationState, setAdLocation } from "@store/adsSlice";
import { toast } from "react-hot-toast";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate"; //(import hook)
import { useForm } from "antd/lib/form/Form";
import dayjs from "dayjs";

const { TextArea } = Input;
const AdsDetails = () => {
  const { t } = useTranslate();
  const [form] = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const language = useSelector(languageState);
  const [isLoading, setIsLoading] = useState(false);
  const [imageURLs, setImageURLs] = useState([]);
  const [error, setError] = useState("");
  const [errorCount, setErrorCount] = useState(1);
  const [showMore, setShowMore] = useState(false);
  const [extrasCheckboxValues, setExtrasCheckboxValues] = useState([]);
  const [selectedCheckboxOption, setSelectedCheckboxOption] = useState([]);
  const GetAdsLocation = useSelector(GetAdsLocationState);
  const [reloadId, setReloadId] = useState(null);
  const [attributeId, setAttributeId] = useState(null);
  const [tempCustomData, setTempCustomData] = useState([]);
  const [depndentstate, setDependentState] = useState([]);
  const dependentData = useSelector((state) => state?.customFields?.dependent);

  const selectedCategoryData = useSelector(
    (state) => state?.category?.selectedMainCategory
  );
  const adsSummaryData = useSelector((state) => state?.ads?.adsSummary);
  const firstCategory = selectedCategoryData[0];
  const phoneNumberSchema = Yup.object().shape({
    "Phone Number": Yup.string().matches(/^[0-9]{12}$/, `${t("phone_rule")}`),
  });
  const priceSchema = Yup.object().shape({
    Price: Yup.number().min(2000, `${t("price_rule")}`), // Adjust the minimum value as needed
  });
  const kilometersSchema = Yup.object().shape({
    Kilometers: Yup.number().integer(`${t("kilometers_rule")}`),
    // Add validation for other fields if needed
  });
  const selectedCategoryId = useSelector(
    (state) => state?.category?.selectedCategoryId
  );
  const customFieldsData = useSelector(
    (state) => state?.customFields?.customFieldsData
  );
  const filteredFields = customFieldsData?.filter(
    (customField) => customField.categoryPageId === 2
  );
  useEffect(() => {
    // Fetch custom fields when the component mounts
    dispatch(fetchCustomFields(selectedCategoryId));
  }, [dispatch, selectedCategoryId]);

  useEffect(() => {
    if (Array.isArray(dependentData)) {
      setDependentState([...dependentData]);
    }
  }, [dependentData]);

  ////////////////////////////////////////////////////////////////

  const handleFileChange = async (event) => {
    setIsLoading(true);
    const files = event.target.files;

    if (files?.length > 0) {
      try {
        const formData = new FormData();
        for (const file of files) {
          formData.append("files", file);
        }

        const response = await clientBaseURL.post(
          clientEndPoints.fileUpload,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        const S3URLS = response?.data?.data;
        const S3UrlsArray = S3URLS.split(",");
        setImageURLs(S3UrlsArray);
      } catch (error) {
        console.error("Error Uploading Files", error);
      }

      setIsLoading(false);
    }
  };
  const handleDeleteImage = (index) => {
    const updatedImages = [...imageURLs];

    // Remove the deleted image and file
    updatedImages.splice(index, 1);

    setImageURLs(updatedImages);
  };

  //////////////////////////////////////////////////////////

  const handleToggleShowMore = () => {
    setShowMore(!showMore);
  };

  const handleCheckBoxChange = (e, option) => {
    console.log(e.target.checked, option);
    if (e.target.checked) {
      setExtrasCheckboxValues([...extrasCheckboxValues, option]);
    } else {
      setExtrasCheckboxValues(
        extrasCheckboxValues?.filter((item) => item.key !== option.key)
      );
    }
  };
  useEffect(() => {
    let valuesOfExtras = [];
    let arValues = [];
    extrasCheckboxValues?.forEach((items) => {
      valuesOfExtras.push(items?.label?.trim());
      arValues.push(items?.labelArb?.trim());
    });
    setSelectedCheckboxOption({
      name: `Extras`,
      name_ar: `إضافيات`, // You can adjust this part based on your needs
      value: valuesOfExtras.join(", "), // Convert to string
      value_ar: arValues.join(", "),
      field: "checkboxes",
    });
  }, [extrasCheckboxValues]);

  const initialOptions = filteredFields
    ?.filter((item) => item?.categoryFieldName === "Extras")[0]
    ?.Attributes?.map((options, index) => ({
      key: (options?.attributeName + String(index)).replaceAll(/\s/g, ""), // Add key prop here
      value: options?.systemValue,
      label: options?.attributeName,
      labelArb: options?.attributeNameAr,
    }))
    .slice(0, 10);
  const extraOptions = filteredFields
    ?.filter((item) => item?.categoryFieldName === "Extras")[0]
    ?.Attributes?.map((options, index) => ({
      key: (options?.attributeName + String(index)).replaceAll(/\s/g, ""), // Add key prop here
      value: options?.systemValue,
      label: options?.attributeName,
      labelArb: options?.attributeNameAr,
    }))
    .slice(10);

  //////////////////////////////////////////////////////////////////
  const SelectChange = (all) => {
    if (all?.custom?.categoryFieldName === "Make") {
      customFieldsData?.forEach((item) => {
        if (dependentData?.includes(item?.CategoryFieldID)) {
          form.setFieldsValue({
            [item?.categoryFieldName.replace(/\s/g, "")]: "",
          });
        }
      });
    }
    if (all?.other?.reloadCategoryfieldId !== 0) {
      setReloadId(all?.other?.reloadCategoryfieldId);
      setAttributeId(all?.other?.attributeId);
    }
  };
  useEffect(() => {
    if (reloadId && attributeId) {
      setDependentState([]);
    }
    let tempCustom = [...customFieldsData];
    tempCustom = tempCustom?.map((item) => {
      if (item?.categoryTypeName === "Dropdown") {
        if (item?.CategoryFieldID === reloadId) {
          const updatedAttributes = item?.Attributes?.filter((items) => {
            if (items?.reloadByFieldIds === attributeId) {
              return items; // Return the item if the condition is met
            }
          });
          return { ...item, Attributes: updatedAttributes };
        }
      }
      return item; // Return the original item if it's not a Dropdown
    });
    setTempCustomData(tempCustom);
  }, [reloadId, attributeId, customFieldsData]);

  const GetAttributes = (fields) => {
    let attr = [];

    tempCustomData?.forEach((item) => {
      if (item?.categoryTypeName === "Dropdown") {
        if (item?.CategoryFieldID === fields?.CategoryFieldID) {
          attr = item?.Attributes?.map((items) => {
            return {
              label:
                language === "en"
                  ? items?.attributeName
                  : items?.attributeNameAr,
              value:
                language === "en"
                  ? items?.attributeName
                  : items?.attributeNameAr,
              other: items,
              custom: fields,
            };
          });
        }
      }
    });
    return attr;
  };
  const renderCustomField = (customField) => {
    switch (customField.categoryTypeId) {
      case "1":
        return (
          <Input
            name={customField?.categoryFieldName.trim()}
            placeholder={
              language === "en"
                ? customField?.categoryFieldName?.trim()
                : customField?.categoryFieldNameArabic?.trim()
            }
            className="w-full hover:border-primary placeholder:font-Montserrat"
            size="large"
          />
        );
      case "2":
        const selectedOptions = GetAttributes(customField);

        return (
          <Select
            name={customField?.categoryFieldName.replace(/\s/g, "")}
            className="w-full  hover:border-primary placeholder:font-Montserrat"
            disabled={depndentstate?.includes(customField?.CategoryFieldID)}
            popupClassName={language === "ar" ? "listitselect" : ""}
            placeholder={
              language === "en"
                ? customField?.categoryFieldName?.trim()
                : customField?.categoryFieldNameArabic?.trim()
            }
            showSearch
            onChange={SelectChange}
            size="large"
            options={selectedOptions}
          />
        );
      case "4":
        return (
          <div className={`relative w-full border rounded-sm`}>
            <div className="flex justify-between items-center border-b border-gray-300 border-opacity-70  p-2">
              <div className="text-base font-medium text-gray-500">
                {language === "en"
                  ? customField?.categoryFieldName?.trim()
                  : customField?.categoryFieldNameArabic?.trim()}
              </div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleToggleShowMore}
                  className="flex items-center text-red-500 focus:outline-none"
                >
                  <span className={`${language === "en" ? "mr-1" : "ml-1"}`}>
                    {showMore ? `${t("show_less")}` : `${t("show_more")}`}
                  </span>
                  <svg
                    className={`w-2.5 h-2.5 mt-1 transition-transform transform text-red-500 ${
                      showMore ? "rotate-[-180]" : ""
                    }`}
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 10 6"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={showMore ? "M1 5l4-4 4 4" : "M1 1l4 4 4-4"}
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex flex-wrap">
              {initialOptions?.map((option, index) => (
                <div
                  key={index}
                  className="w-1/2 p-2 flex items-center gap-2"
                  dir={language === "ar" ? "rtl" : "ltr"}
                >
                  <span>
                    {language === "en" ? option?.label : option?.labelArb}
                  </span>
                  <Checkbox onChange={(e) => handleCheckBoxChange(e, option)} />
                </div>
              ))}
            </div>
            {showMore && (
              <div className="border-t border-gray-300 border-opacity-70  py-2 flex flex-wrap">
                {extraOptions?.map((option, index) => (
                  <div
                    key={index}
                    className="w-1/2 p-2 flex items-center gap-2"
                    dir={language === "ar" ? "rtl" : "ltr"}
                  >
                    <span>
                      {language === "en" ? option?.label : option?.labelArb}
                    </span>
                    <Checkbox
                      onChange={(e) => handleCheckBoxChange(e, option)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case "6":
        return (
          <Input
            name={customField?.categoryFieldName.trim()}
            type="number"
            placeholder={
              language === "en"
                ? customField?.categoryFieldName?.trim()
                : customField?.categoryFieldNameArabic?.trim()
            }
            className="w-full hover:border-primary placeholder:font-Montserrat"
            size="large"
          />
        );
      case "7":
        return (
          <TextArea
            rows={4}
            name={customField?.categoryFieldName.trim()}
            placeholder={
              language === "en"
                ? customField?.categoryFieldName?.trim()
                : customField?.categoryFieldNameArabic?.trim()
            }
            className="w-full hover:border-primary placeholder:font-Montserrat"
            size="large"
          />
        );
      case "8":
        return (
          <>
            <label
              htmlFor={customField?.categoryFieldName.trim()}
              className="relative cursor-pointer font-Montserrat"
            >
              <input
                name={customField?.categoryFieldName.trim()}
                id={customField?.categoryFieldName.trim()}
                type={customField?.categoryTypeName.trim()}
                style={{ display: "none" }}
                multiple
                onChange={handleFileChange}
              />
              <div
                className={`flex items-center justify-center py-2 w-full rounded-sm ${
                  imageURLs.length > 0 ? "mb-4" : "mb-0"
                } border hover:border-primary ${
                  error
                    ? "border-red-500 hover:border-red-500"
                    : "border-gray-300"
                }`}
                name={customField?.categoryFieldName.trim()}
              >
                <FontAwesomeIcon
                  icon={faCamera}
                  className={`${
                    error ? "text-red-500" : "text-secondary"
                  } text-base`}
                />
                <span
                  className={`${
                    language === "ar" && "pr-2"
                  } pl-2 font-Montserrat ${
                    error ? "text-red-500" : "text-secondary"
                  }`}
                >
                  {t("add_pictures")}
                </span>
              </div>
            </label>
            <span className="text-red-500">
              {customField?.categoryFieldName.trim() === "Add Pictures" &&
                error &&
                errorCount !== 1 &&
                error}
            </span>
            {isLoading && (
              <div className="flex justify-center mb-4">
                <RotatingLines
                  visible={true}
                  height="50"
                  width="50"
                  color="grey"
                  strokeWidth="5"
                  strokeColor="#A2B615"
                  animationDuration="0.75"
                  ariaLabel="rotating-lines-loading"
                />
              </div>
            )}

            {imageURLs.length > 0 && (
              <div className="flex flex-wrap">
                {imageURLs.map((url, index) => (
                  <div
                    key={index}
                    className="relative w-48 h-28 mb-4 mx-auto overflow-hidden"
                  >
                    <img
                      src={url}
                      alt={`Uploaded ${index}`}
                      className="w-full h-full object-cover rounded-md"
                    />
                    <button
                      type="button"
                      className="absolute top-0 right-0 bg-white p-1 rounded-full"
                      onClick={() => handleDeleteImage(index)}
                    >
                      <img src={cross} alt="cross icon" className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        );

      case "9":
        const maxyear = dayjs(customField?.max_length);
        const minYear = dayjs(customField?.min_length);
        const maxDate = maxyear.endOf("year");
        const minDate = minYear.startOf("year");
        return (
          <DatePicker
            name={customField?.categoryFieldName.trim()}
            placeholder={
              language === "en"
                ? customField?.categoryFieldName?.trim()
                : customField?.categoryFieldNameArabic?.trim()
            }
            className="w-full rounded hover:border-primary"
            size="large"
            picker="year"
            minDate={minDate}
            maxDate={maxDate}
          />
        );
      case "10":
        return (
          <AutoComplete
            className="w-full hover:border-primary placeholder:font-Montserrat border rounded-sm border-gray-200 focus:border-primary outline-none py-2 px-3 mb-6"
            name={customField?.categoryFieldName.trim()}
            holder={customField?.categoryFieldName.trim()}
            placeholder={
              language === "en"
                ? customField?.categoryFieldName?.trim()
                : customField?.categoryFieldNameArabic?.trim()
            }
          />
        );

      default:
        return null;
    }
  };

  const GetValue = (currData, currField) => {
    if (currData[0] === "Year") {
      return currData[1]?.$y;
    } else if (currField?.categoryTypeName === "Number") {
      return Number(currData[1]);
    } else if (currField?.categoryTypeName === "Dropdown") {
      let data = "";
      currField?.Attributes?.forEach((item) => {
        let cond =
          language === "en"
            ? item?.attributeName.trim()
            : item?.attributeNameAr.trim();
        if (currData[1].trim() === cond) {
          data = item?.attributeName;
        }
      });
      return data;
    } else {
      return currData[1];
    }
  };
  const GetArValue = (currData, currField) => {
    if (currData[0] === "Year") {
      return currData[1]?.$y;
    } else if (currField?.categoryTypeName === "Number") {
      return Number(currData[1]);
    } else if (currField?.categoryTypeName === "Dropdown") {
      let data = "";
      currField?.Attributes?.forEach((item) => {
        let cond =
          language === "en"
            ? item?.attributeName.trim()
            : item?.attributeNameAr.trim();
        if (currData[1].trim() === cond) {
          data = item?.attributeNameAr;
        }
      });
      return data;
    } else {
      return currData[1];
    }
  };
  function onFinish(values) {
    if (!GetAdsLocation) {
      toast.error(`${t("location_required")}`);
      return;
    }
    values = { ...values, "Add Location": GetAdsLocation };

    dispatch(setAdLocation(null));
    setErrorCount(errorCount + 1);
    let imagesLinks = "";
    let preparedData = [];
    let data = Object.entries(values);
    for (let i = 0; i < filteredFields.length; i++) {
      for (let j = 0; j < data.length; j++) {
        if (filteredFields[i].categoryFieldName.trim() === data[j][0]) {
          if (imageURLs.length > 0) {
            imagesLinks = imageURLs.join(",");
          }

          const newDataEntry = {
            name: filteredFields[i].categoryFieldName.trim(),
            name_ar: filteredFields[i].categoryFieldNameArabic.trim(),
            value:
              data[j][0] === "Add Pictures"
                ? imagesLinks
                : GetValue(data[j], filteredFields[i]),
            value_ar:
              data[j][0] === "Add Pictures"
                ? imagesLinks
                : GetArValue(data[j], filteredFields[i]),
            field: filteredFields[i].categoryTypeName.toLowerCase().trim(),
          };

          preparedData = [...preparedData, newDataEntry];
        }
      }
    }
    if (!imagesLinks) {
      return;
    } else {
      setError("");
    }
    preparedData = preparedData?.filter((item) => item?.name !== "Extras");

    dispatch(setAdsDetails([...preparedData, { ...selectedCheckboxOption }]));
    if (firstCategory.name.toLowerCase() === "cars") {
      navigate("/ads-menu/vin-number/ads-summary/ads-details/ads-agreement");
    } else {
      navigate("/ads-menu/ads-details/ads-agreement");
    }
  }
  useEffect(() => {
    if (imageURLs?.length === 0 && errorCount !== 1) {
      setError(`${t("ads_pictures")}`);
    } else {
      setError("");
    }
  }, [imageURLs, errorCount]);
  function onFinishFailed(values) {
    console.log("Failed values", values);
    setErrorCount(errorCount + 1);
    toast.error("Please fill all fields");
    const firstErrorField = document.querySelector(
      ".ant-form-item-explain-error"
    ); // Find the first field with error
    console.log("firsk", firstErrorField);
    if (firstErrorField) {
      firstErrorField.scrollIntoView({
        behavior: "smooth",
        block: "center",
      }); // Scroll to the field
    }
  }
  const phoneNumberValidation = async (_, value) => {
    if (!value) {
      throw new Error();
    }
    try {
      await phoneNumberSchema.validate({ "Phone Number": value });
    } catch (error) {
      throw new Error(error.errors[0]);
    }
  };
  const priceValidation = async (_, value) => {
    if (!value) {
      throw new Error();
    }
    try {
      await priceSchema.validate({ Price: value });
    } catch (error) {
      throw new Error(error.errors[0]);
    }
  };
  const kilometersValidation = async (_, value) => {
    if (!value) {
      throw new Error();
    }
    try {
      await kilometersSchema.validate({ Kilometers: value });
    } catch (error) {
      throw new Error(error.errors[0]);
    }
  };
  return (
    <Container className="flex justify-center">
      <Wrapper className="my-8 w-full max-w-md mx-4">
        <Logo className="w-20" />
        <H1 className="font-semibold font-Montserrat sm:font-bold text-2xl text-secondary sm:text-3xl  mb-6  text-center">
          {t("you’re_almost_there!")}
        </H1>
        <p className="text-center font-normal font-Montserrat text-lg mb-6 text-tertiaryColor">
          {t("ad_post_guideline")}
        </p>
        {firstCategory.name.toLowerCase() === "cars" && (
          <SummaryTable adsSummary={adsSummaryData} className="mb-6" />
        )}
        <Form
          className="w-full"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          encType="multipart/form-data"
          form={form}
        >
          {filteredFields?.map((customField) => {
            return customField?.categoryFieldName.trim() === "Add Location" ? (
              renderCustomField(customField)
            ) : (
              <Form.Item
                key={customField?.CategoryFieldID}
                name={customField?.categoryFieldName.trim()}
                rules={[
                  {
                    required:
                      customField?.categoryFieldName.trim() ===
                        "Add Pictures" ||
                      customField?.categoryFieldName.trim() === "Extras"
                        ? false
                        : Boolean(`${customField?.is_required}`),
                    message: `${
                      language === "en"
                        ? `${customField?.categoryFieldName?.trim()} is Required`
                        : `${customField?.categoryFieldNameArabic?.trim()} مطلوب`
                    }`,
                  },
                  () => ({
                    validator(rule, value) {
                      switch (customField.categoryFieldName.trim()) {
                        case "Price":
                          return priceValidation(rule, value);
                        case "Kilometers":
                          return kilometersValidation(rule, value);
                        case "Phone Number":
                          return phoneNumberValidation(rule, value);
                        default:
                          return Promise.resolve(); // No validation needed for other fields
                      }
                    },
                  }),
                ]}
              >
                {renderCustomField(customField)}
              </Form.Item>
            );
          })}

          <Button
            type="submit"
            className="mb-6 bg-primary py-3 font-Montserrat rounded-md text-white font-medium text-lg"
          >
            {t("next")}
          </Button>
        </Form>
      </Wrapper>
    </Container>
  );
};

export default AdsDetails;
