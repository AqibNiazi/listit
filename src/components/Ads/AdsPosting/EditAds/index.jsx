import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Wrapper from "@components/Ads/UI/Wrapper";
import { H1, Logo, Button, Container, Loader } from "@UI";
import { useDispatch, useSelector } from "react-redux";
import { fetchCustomFields } from "@store/customFieldSlice";
import { Form, DatePicker, Input, Select, Checkbox } from "antd";
import { faCamera, cross, FontAwesomeIcon } from "@Asset";
import { RotatingLines } from "react-loader-spinner";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import * as Yup from "yup";
import { useForm } from "antd/lib/form/Form";
import AutoComplete from "@utilities/maps/AutoComplete";
import { GetAdsLocationState, setAdLocation } from "@store/adsSlice";
import { toast } from "react-hot-toast";
import { languageState } from "@store/translationSlice";
import { HandleErrorMsg } from "@helper";
import useTranslate from "@hooks/useTranslate";
import dayjs from "dayjs";
const { TextArea } = Input;
const EditAds = () => {
  const { t } = useTranslate();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const language = useSelector(languageState);
  const [form] = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [imageURLs, setImageURLs] = useState([]);
  const [error, setError] = useState("");
  const [errorCount, setErrorCount] = useState(1);
  const [showMore, setShowMore] = useState(false);
  const [extrasCheckboxValues, setExtrasCheckboxValues] = useState([]);
  const [selectedCheckboxOption, setSelectedCheckboxOption] = useState([]);
  const editAdsData = useSelector((state) => state?.ads?.editAdsData);
  const GetAdsLocation = useSelector(GetAdsLocationState);
  const [defaultAutocompleteValue, setdefaultAutocompleteValue] = useState("");
  const [editLoading, setEditLoading] = useState(false);
  const [reloadId, setReloadId] = useState(null);
  const [attributeId, setAttributeId] = useState(null);
  const [tempCustomData, setTempCustomData] = useState([]);
  const [depndentstate, setDependentState] = useState([]);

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
  const selectedAdId = editAdsData?.categoryId;
  const customFieldsData = useSelector(
    (state) => state?.customFields?.customFieldsData
  );
  const dependentData = useSelector((state) => state?.customFields?.dependent);

  useEffect(() => {
    // Fetch custom fields when the component mounts
    dispatch(fetchCustomFields(selectedAdId));
  }, [dispatch, selectedAdId]);

  useEffect(() => {
    if (Array.isArray(dependentData)) {
      setDependentState([...dependentData]);
    }
  }, [dependentData]);

  useEffect(() => {
    if (!editAdsData) return;
    let tempdata = {};
    editAdsData?.data?.length > 0 &&
      editAdsData?.data?.forEach((item) => {
        if (item?.name === "Add Pictures") {
          let name = item?.name?.trim();
          let value = Array.isArray(item?.value)
            ? item?.edited_value
              ? item?.edited_value
              : item?.value
            : item?.edited_value
            ? item?.edited_value?.split(",")
            : item?.value?.split(",");
          setImageURLs(value);
          tempdata = { ...tempdata, [name]: value };
        } else if (item?.name === "Extras") {
          let name = item?.name?.trim();
          tempdata = { ...tempdata, [name]: item?.value };
          let temp = [];
          (item?.edited_value ? item?.edited_value : item?.value?.split(","))
            ?.length > 0 &&
            (item?.edited_value ? item?.edited_value : item?.value)
              ?.split(",")
              ?.forEach((child, index) => {
                temp.push({
                  key: (child + String(index)).replaceAll(/\s/g, ""), // Add key prop here
                  value: child,
                  label: child,
                  labelArb: item?.value_ar?.split(",")[index],
                });
              });

          setExtrasCheckboxValues(temp);
        } else if (item?.name === "Year") {
          let name = item?.name?.trim();
          // let yearValue = parseInt(
          //   item?.edited_value ? item?.edited_value : item?.value
          // ); // Assuming item.value contains the year as string
          let yearValue = item?.edited_value ? item?.edited_value : item?.value;
          // Assuming item.value contains the year as string
          tempdata = {
            ...tempdata,
            // [name]: moment(yearValue, "YYYY"), // Converting year string to moment object
            [name]: dayjs(String(yearValue)), // Converting year string to moment object
          };
        } else if (item?.name === "Add Location") {
          setdefaultAutocompleteValue(
            item?.edited_value
              ? item?.edited_value?.split("_")[0]
              : item?.value?.split("_")[0]
          );
          dispatch(
            setAdLocation(item?.edited_value ? item?.edited_value : item?.value)
          );
        } else {
          let name = item?.name?.trim();
          // language === "en" ? item?.name?.trim() : item?.name_ar?.trim();
          let value =
            language === "en"
              ? item?.edited_value
                ? item?.edited_value
                : item?.value
              : item?.edited_value_ar
              ? item?.edited_value_ar
              : item?.value_ar;
          tempdata = { ...tempdata, [name]: value };
        }
      });

    form.setFieldsValue(tempdata);
  }, [editAdsData]);

  const GetAdsLocationCheckedStatus = (opt) => {
    if (extrasCheckboxValues?.length === 0) return;
    let label = false;
    for (let index = 0; index < extrasCheckboxValues.length; index++) {
      if (extrasCheckboxValues[index]?.label.trim() == opt?.label.trim()) {
        label = true;
        break;
      } else {
        label = false;
      }
    }

    return label;
  };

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
        setImageURLs([...imageURLs, ...S3UrlsArray]);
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
    if (e.target.checked) {
      setExtrasCheckboxValues([...extrasCheckboxValues, option]);
    } else {
      setExtrasCheckboxValues(
        extrasCheckboxValues?.filter(
          (item) => item.label.trim() !== option.label.trim()
        )
      );
    }
  };
  useEffect(() => {
    let valuesOfExtras = [];
    let labelAr = [];
    extrasCheckboxValues?.forEach((items) => {
      valuesOfExtras.push(items?.label?.trim());
      labelAr.push(items?.labelArb?.trim());
    });
    setSelectedCheckboxOption({
      name: `Extras`,
      name_ar: `إضافيات`, // You can adjust this part based on your needs
      value: valuesOfExtras.join(", "), // Convert to string
      value_ar: labelAr.join(", "),
      field: "checkboxes",
    });
  }, [extrasCheckboxValues]);

  const extraOptions = customFieldsData
    ?.filter((item) => item?.categoryFieldName === "Extras")[0]
    ?.Attributes?.map((options, index) => ({
      key: (options?.attributeName + String(index)).replaceAll(/\s/g, ""), // Add key prop here
      value: options?.systemValue,
      label: options?.attributeName,
      labelArb: options?.attributeNameAr,
    }));
  //////////////////////////////////////////////////////////////////
  const SelectChange = (value, all) => {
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
      customFieldsData?.forEach((item) => {
        if (depndentstate?.includes(item?.CategoryFieldID)) {
          form.setFieldsValue({
            [item?.categoryFieldName.replace(/\s/g, "")]: "",
          });
        }
      });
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
        if (!depndentstate?.includes(item?.CategoryFieldID)) {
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
      }
    });
    return attr;
  };
  const renderCustomField = (customField) => {
    switch (customField?.categoryTypeId) {
      case "1":
        return (
          <>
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
          </>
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
                    {showMore ? `${t("hide")}` : `${t("show")}`}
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
                      dir="ltr"
                      defaultChecked={GetAdsLocationCheckedStatus(option)}
                      // label={
                      //   language === "en" ? option?.label : option?.labelArb
                      // }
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
                className={`flex items-center justify-center py-2 w-full rounded-[2px] ${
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
        const maxyear = dayjs(String(customField?.max_length));
        const minYear = dayjs(String(customField?.min_length));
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
            className="w-full hover:border-primary placeholder:font-Montserrat border border-gray-200 focus:border-primary outline-none py-2 px-3 mb-4"
            name={customField?.categoryFieldName.trim()}
            holder={customField?.categoryFieldName.trim()}
            value={defaultAutocompleteValue}
          />
        );

      default:
        return null;
    }
  };
  const GetValue = (currData, currField) => {
    if (currData[0] === "Year") {
      return currData[1].$d;
    } else if (currData[0] === "Add Pictures") {
      let imagesLinks = "";
      if (imageURLs.length > 0) {
        imagesLinks = imageURLs.join(",");
      }
      return imagesLinks;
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
    } else if (currData[0] === "Add Pictures") {
      let imagesLinks = "";
      if (imageURLs.length > 0) {
        imagesLinks = imageURLs.join(",");
      }
      return imagesLinks;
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
  async function onFinish(values) {
    if (!GetAdsLocation) {
      toast.error(`${t("location_required")}`);
      return;
    }
    values = { ...values, "Add Location": GetAdsLocation };
    setEditLoading(true);
    setErrorCount(errorCount + 1);
    let imagesLinks = "";
    let preparedData = [];
    let data = Object.entries(values);
    for (let i = 0; i < customFieldsData?.length; i++) {
      for (let j = 0; j < data?.length; j++) {
        if (customFieldsData[i]?.categoryFieldName?.trim() === data[j][0]) {
          if (imageURLs?.length > 0) {
            imagesLinks = imageURLs?.join(",");
          }

          const newDataEntry = {
            name: customFieldsData[i]?.categoryFieldName?.trim(),
            name_ar: customFieldsData[i]?.categoryFieldNameArabic?.trim(),
            value: GetValue(data[j], customFieldsData[i]),
            value_ar: GetArValue(data[j], customFieldsData[i]),
            field: customFieldsData[i]?.categoryTypeName?.toLowerCase()?.trim(),
          };

          preparedData = [...preparedData, newDataEntry];
        }
      }
    }
    if (!imagesLinks) {
      setEditLoading(false);
      return;
    } else {
      setError("");
    }
    preparedData = preparedData?.filter((item) => item?.name !== "Extras");
    let finaldata = [...preparedData, { ...selectedCheckboxOption }];

    try {
      let res = await clientBaseURL.put(
        `${clientEndPoints?.editAd}/${editAdsData?._id}`,
        { data: finaldata },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (res?.status === 200) {
        HandleErrorMsg("200", res?.data?.message);
        dispatch(setAdLocation(null));
        setdefaultAutocompleteValue(null);
        navigate("/my-ads");
      }
    } catch (error) {
      HandleErrorMsg("", error);
    } finally {
      setEditLoading(false);
    }

    setEditLoading(false);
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

    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" }); // Scroll to the field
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
        <p className="text-center font-normal font-Montserrat text-lg mb-6 text-tertiary">
          {t("ad_post_guideline")}
        </p>
        <Form
          className="w-full"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          encType="multipart/form-data"
          form={form}
        >
          {customFieldsData?.map((customField) => {
            return customField?.categoryFieldName.trim() === "Add Location" ? (
              <>{renderCustomField(customField)}</>
            ) : (
              <>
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
              </>
            );
          })}

          <Button
            type="submit"
            disabled={editLoading}
            className="mb-6 bg-primary py-3 font-Montserrat rounded-md text-white font-medium text-lg"
          >
            {editLoading ? (
              <div className="flex justify-center items-center">
                <Loader width={"30px"} height={"30px"} color="white" />
              </div>
            ) : (
              t("submit")
            )}
          </Button>
        </Form>
      </Wrapper>
    </Container>
  );
};

export default EditAds;
