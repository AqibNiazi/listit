import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Wrapper from "@components/Ads/UI/Wrapper";
import { H1, Logo, Button, Container } from "@UI";
import { useDispatch, useSelector } from "react-redux";
import { fetchCustomFields } from "@store/customFieldSlice";
import { setAdsSummary } from "@store/adsSlice";
import { Form, Input, Select, DatePicker } from "antd";
import * as Yup from "yup";
import { useForm } from "antd/lib/form/Form";
import useTranslate from "@hooks/useTranslate"; //(import hook)
import { languageState } from "@store/translationSlice";
import { GetFormValues } from "@helper";
import { toast } from "react-hot-toast";
import dayjs from "dayjs";
const AdsSummary = () => {
  const { t } = useTranslate();
  const vinNumber = useSelector((state) => state?.ads?.vinData);
  const [form] = useForm();
  const language = useSelector(languageState);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [reloadId, setReloadId] = useState(null);
  const [attributeId, setAttributeId] = useState(null);
  const [depndentstate, setDependentState] = useState([]);
  const dependentData = useSelector((state) => state?.customFields?.dependent);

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
  const [tempCustomData, setTempCustomData] = useState([]);
  const attributeList = useSelector(
    (state) => state?.customFields?.attributeList
  );

  const filteredFields = customFieldsData?.filter(
    (customField) => customField.categoryPageId === 1
  );
  useEffect(() => {
    dispatch(fetchCustomFields(selectedCategoryId));
  }, [dispatch, selectedCategoryId]);
  useEffect(() => {
    if (!vinNumber) return;
    form.setFieldsValue({
      Manufacturer: vinNumber?.data?.manufacturer,
      "Regional Spec": vinNumber?.data?.region,
      // Year: Number(vinNumber?.data?.year),
    });
  }, [vinNumber]);
  useEffect(() => {
    if (Array.isArray(dependentData)) {
      setDependentState([...dependentData]);
    }
  }, [dependentData]);

  const resetCategoryFields = (customFields, attributeId) => {
    // console.log("custom", customFields, "attributeId", attributeId);
  };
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
      setDependentState([]);
    }

    let tempCustom = [...customFieldsData];
    tempCustom = tempCustom?.map((item) => {
      if (item?.categoryTypeName === "Dropdown") {
        if (item?.CategoryFieldID === reloadId) {
          const updatedAttributes = item?.Attributes?.filter((items) => {
            if (items?.reloadByFieldIds === attributeId) {
              return items;
            }
          });
          return { ...item, Attributes: updatedAttributes };
        }
      }

      return item;
    });
    setTempCustomData(tempCustom);
  }, [reloadId, attributeId, customFieldsData]);

  const GetAttributes = (fields) => {
    let attr = [];

    tempCustomData?.forEach((item) => {
      if (item?.categoryTypeName === "Dropdown") {
        // if (!depndentstate?.includes(item?.CategoryFieldID)) {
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
        // }
      }
    });
    return attr;
  };

  const renderCustomField = (customField, index) => {
    switch (customField.categoryTypeId) {
      case "1":
        return (
          <Input
            name={customField?.categoryFieldName?.trim()}
            className="w-full rounded hover:border-primary"
            size="large"
            placeholder={
              language === "en"
                ? customField?.categoryFieldName?.trim()
                : customField?.categoryFieldNameArabic?.trim()
            }
          />
        );
      case "2":
        const selectedOptions = GetAttributes(customField);

        return (
          <Select
            name={customField?.categoryFieldName.replace(/\s/g, "")}
            className={"w-full rounded hover:border-primary"}
            // style={{ textAlign: "right" }}
            popupClassName={language === "ar" ? "listitselect" : ""}
            disabled={depndentstate?.includes(customField?.CategoryFieldID)}
            placeholder={
              language === "en"
                ? customField?.categoryFieldName?.trim()
                : customField?.categoryFieldNameArabic?.trim()
            }
            showSearch
            size="large"
            options={selectedOptions}
            onChange={(value, all) => {
              SelectChange(value, all);
              resetCategoryFields(
                customField,
                selectedOptions[
                  selectedOptions.findIndex((opt) => opt.value === value)
                ]
              );
            }}
          />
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
            className="w-full rounded hover:border-primary"
            size="large"
          />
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
    let preparedData = [];
    let data = Object.entries(values);
    GetFormValues(data, filteredFields);
    for (let i = 0; i < filteredFields.length; i++) {
      for (let j = 0; j < data.length; j++) {
        if (filteredFields[i].categoryFieldName?.trim() === data[j][0]) {
          const newDataEntry = {
            name: filteredFields[i]?.categoryFieldName?.trim(),
            name_ar: filteredFields[i]?.categoryFieldNameArabic?.trim(),
            value: GetValue(data[j], filteredFields[i]),
            value_ar: GetArValue(data[j], filteredFields[i]),
            field: filteredFields[i]?.categoryTypeName?.toLowerCase()?.trim(),
          };
          preparedData = [...preparedData, newDataEntry];
        }
      }
    }

    dispatch(setAdsSummary(preparedData));
    navigate("/ads-menu/vin-number/ads-summary/ads-details");
  }
  function onFinishFailed(values) {
    console.log("on failed", values);
    toast.error("Please fill all fields");
    const firstErrorField = document.querySelector(
      ".ant-form-item-explain-error"
    ); // Find the first field with error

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
        <H1 className="font-semibold sm:font-bold text-2xl text-secondary sm:text-3xl  mb-6  text-center">
          {t("you’re_almost_there!")}
        </H1>
        <p className="text-center font-normal text-lg mb-6 text-tertiary font-Montserrat">
          {t("ad_post_guideline")}
        </p>
        <Form
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          encType="multipart/form-data"
          className="w-full"
          form={form}
        >
          {filteredFields?.map((customField, index) => (
            <Form.Item
              key={`${
                customField?.CategoryFieldID
              }_${customField?.categoryFieldName.trim()}_${index}`}
              name={customField?.categoryFieldName.trim()}
              className="mb-6"
              rules={[
                {
                  required: customField,
                  message: `${
                    language === "en"
                      ? `${customField?.categoryFieldName?.trim()} is Required`
                      : `${customField?.categoryFieldNameArabic?.trim()} مطلوب`
                  }  `,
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
              {renderCustomField(customField, index)}
            </Form.Item>
          ))}

          <Button
            type="submit"
            className="mb-6 bg-primary py-2 rounded text-white font-Montserrat font-semibold text-lg"
          >
            {t("next")}
          </Button>
        </Form>
      </Wrapper>
    </Container>
  );
};

export default AdsSummary;
