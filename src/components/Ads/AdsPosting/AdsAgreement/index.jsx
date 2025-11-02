import React,{useState} from "react";
import Wrapper from "@components/Ads/UI/Wrapper";
import { Logo, Container, Button, H1, H2,Loader } from "@UI";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import toast from "react-hot-toast";
import { setAdsSummary, setAdsDetails } from "@store/adsSlice";
import useTranslate from "@hooks/useTranslate"; //(import hook)
import { languageState } from "@store/translationSlice";
const AdsAgreement = () => {
  const navigate = useNavigate();
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const dispatch = useDispatch();
  const selectedCategoryData = useSelector(
    (state) => state?.category?.selectedMainCategory
  );
  const [loading, setLoading] = useState(false);
  const firstCategory = selectedCategoryData[0];
  const firstCategoryId = firstCategory?.id;

  const finalCategory = selectedCategoryData[selectedCategoryData.length - 1];
  const finalCategoryId = finalCategory?.id;

  const adsSummaryData = useSelector((state) => state?.ads?.adsSummary);
  const adsDetailsData = useSelector((state) => state?.ads?.adsDetails);
  ///////////////////////Emirate start///////////
  const emirateFromSummary = adsSummaryData.find(
    (item) => item?.name === "Emirates"
  );
  const emirateFromDetails = adsDetailsData.find(
    (item) => item?.name === "Emirates"
  );

  let emirate;
  if (emirateFromSummary) {
    emirate = emirateFromSummary;
  } else if (emirateFromDetails) {
    emirate = emirateFromDetails;
  }

  let emiratesValue;
  if (emirate) {
    emiratesValue = emirate.value.replace(/\s+/g, "-");
  }
  //////////////////////Emirates End/////////
  //////////////////Title Start////////
  const title = adsDetailsData.find((item) => item?.name === "Title");
  const titleValue = title?.value?.replace(/\s+/g, "-");
  /////////////////Title End///////
  ///////////////Price Start//////////
  const priceFromSummary = adsSummaryData.find(
    (item) => item?.name === "Price"
  );
  const priceFromDetails = adsDetailsData.find(
    (item) => item?.name === "Price"
  );

  let price;
  if (priceFromSummary) {
    price = priceFromSummary;
  } else if (priceFromDetails) {
    price = priceFromDetails;
  }

  const priceValue = price?.value;

  //////////////Price End////////////
  const categoryObject = {
    name: "Category",
    name_ar: "فئة",
    value: firstCategory?.name,
    value_ar: firstCategory?.name_ar,
    field: "category",
  };
  const categoryValue = categoryObject?.value;
  const subCategoriesObject = [];
  for (let i = 1; i < selectedCategoryData.length; i++) {
    subCategoriesObject.push({
      name: `Sub Category ${i}`,
      name_ar: `الفئة الفرعية ${i}`,
      value: selectedCategoryData[i]?.name,
      value_ar: selectedCategoryData[i]?.name_ar,
      field: "subcategory",
    });
  }

  const subCategories = [];
  subCategoriesObject?.map((items) =>
    subCategories.push(items?.value?.replace(/\s+/g, "-"))
  );
  const subCategoriesValue = subCategories.join("/");

  const adsLink = {
    name: "ad_link",
    name_ar: "رابط الإعلان",
    value: `${emiratesValue?.toLowerCase()}/${categoryValue
      ?.replace(/\s+/g, "-")
      ?.toLowerCase()}${
      subCategoriesValue ? "/" + subCategoriesValue.toLowerCase() : ""
    }/${titleValue?.toLowerCase()}`,
    value_ar: `${emiratesValue?.toLowerCase()}/${categoryValue
      ?.replace(/\s+/g, "-")
      ?.toLowerCase()}${
      subCategoriesValue ? "/" + subCategoriesValue.toLowerCase() : ""
    }/${titleValue?.toLowerCase()}`,
    field: "link",
  };
  const metaLink = {
    name: "meta_title",
    name_ar: "عنوان الفوقية",
    value: `Check out ${title?.value} for sale in ${emirate?.value} selling for ${priceValue} AED. Find great ${subCategoriesValue} listings in UAE at Listit.ae`,
    value_ar: `Check out ${title?.value} for sale in ${emirate?.value} selling for ${priceValue} AED. Find great ${subCategoriesValue} listings in UAE at Listit.ae`,
    field: "meta_title",
  };
  const metaDescription = {
    name: "meta_description",
    name_ar: "ميتا الوصف",
    value: `Check this Ad ${title?.value} selling for ${priceValue} AED in ${emirate?.value}. Checkout all Listings of ${categoryValue} in ${subCategoriesValue} in ${emirate?.value}. Listit.ae helps you buy, sell all kinds of motors, cars, bikes, boats, trucks in <city> and across UAE. Want to sell something in ${emirate?.value}, just list your item today at Listit completely FREE!`,
    value_ar: `Check this Ad ${title?.value} selling for ${priceValue} AED in ${emirate?.value}. Checkout all Listings of ${categoryValue} in ${subCategoriesValue} in ${emirate?.value}. Listit.ae helps you buy, sell all kinds of motors, cars, bikes, boats, trucks in <city> and across UAE. Want to sell something in ${emirate?.value}, just list your item today at Listit completely FREE!`,
    field: "meta_description",
  };
  const imageAltText = {
    name: "img_alt_text",
    name_ar: "عنوان الفوقية",
    value: `${title?.value} in ${subCategoriesValue} in ${emirate?.value} at ${priceValue} AED.`,
    value_ar: `${title?.value} in ${subCategoriesValue} in ${emirate?.value} at ${priceValue} AED.`,
    field: "img_alt_text",
  };
  const AdsFinalData = [
    { ...categoryObject },
    ...subCategoriesObject,
    ...adsSummaryData,
    ...adsDetailsData,
    { ...adsLink },
    { ...metaLink },
    { ...metaDescription },
    { ...imageAltText },
  ];

  const messagesArray = [
    {
      id: "1",
      text: `${t("ad_not_live_rule_1")}`,
    },
    { id: "2", text: `${t("ad_not_live_rule_2")}` },
    { id: "3", text: `${t("ad_not_live_rule_3")}` },
    { id: "4", text: `${t("ad_not_live_rule_4")}` },
    { id: "5", text: `${t("ad_not_live_rule_5")}` },
  ];

  const listItems = messagesArray?.map((items) => (
    <li key={items.id} className="text-lg font-normal mb-4">
      <span className="pr-2 font-semibold"> {items.id}.</span>
      <span className="font-medium text-lg"> {items.text}</span>
    </li>
  ));
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token"); // Replace 'your_token_key' with the actual key you are using to store the token in local storage

      const response = await clientBaseURL.post(
        clientEndPoints?.adsSummaryWithCategory,
        {
          data: {
            baseCategoryId: firstCategoryId,
            categoryId: finalCategoryId,
            data: AdsFinalData,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(
        lang === "en" ? response?.data?.message : response?.data?.message_ar
      );
      if (response.status >= 200 && response.status < 300) {
        dispatch(setAdsSummary([]));
        dispatch(setAdsDetails([]));
        navigate("/my-ads");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false); // Hide loader after request completes
    }
  };

  return (
    <Container className="flex justify-center">
      <Wrapper className="my-8 w-full max-w-lg mx-4">
        <Logo className="w-20" />
        <H1 className="font-semibold sm:font-bold text-lg font-Montserrat text-secondary sm:text-xl  mb-6  text-center">
          {t("we_review_ad")}
        </H1>
        <H2 className="font-semibold text-lg mb-6">{t("ad_not_live")}</H2>
        <ul className="mb-6">{listItems}</ul>
        <H2 className="flex flex-col font-Montserrat font-semibold text-lg text-center mb-6">
          <span>{t("more_info_guide")}</span>
          <span className="text-primary cursor-pointer">
            <Link to={"/term-of-use"} target="_black">
              {t("terms_and_conditions")}
            </Link>
          </span>
        </H2>
        <Button
          type="button"
          className="w-full max-w-md mb-6 bg-primary py-3 rounded-md text-white font-Montserrat font-semibold text-lg outline-none hover:outline-none"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <div className="flex justify-center items-center">
              <Loader width={"30px"} height={"30px"} color="white" />
            </div>
          ) : (
            t("i_agree")
          )}
        </Button>
      </Wrapper>
    </Container>
  );
};

export default AdsAgreement;
