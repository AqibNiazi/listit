import React, { useEffect, useState } from "react";
import DisplayAlert from "../../../admin/utilities/Generaic functions/DisplayAlert";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { useNavigate } from "react-router-dom";
import { Loader } from "@UI";
import { setBodyDataForSummaryReducer } from "@store/adsDataSlice";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
import { useSelector, useDispatch } from "react-redux";
import { adminBaseURL, adminEndPoints } from "../../../api/constants";
import {
  bodyDataForSummaryState,
  unSetBodyDataForSummaryReducer,
} from "../../../store/adsDataSlice";
import { unSetFiltersValues } from "@store/filtersValuesSlice";
import {
  setControlIds,
  setModelControlIds,
} from "../../../store/FilterControlRefresh";
const CategoryContent = ({
  shouldShowOtherContent,
  hovertedCategoryData,
  parentCategory,
}) => {
  const { t } = useTranslate();
  const language = useSelector(languageState);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [otherData, setOtherData] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  let categoryData = [];
  let tempItem = null;
  let bodyItems = [];
  const bodyDataForSummary = useSelector(bodyDataForSummaryState);

  useEffect(() => {
    GetCategoryData();
  }, [hovertedCategoryData]);
  const GetCategoryData = async () => {
    if (shouldShowOtherContent) {
      setLoading(true);
      try {
        let response;
        if (parentCategory?.name === "Cars") {
          let result = await clientBaseURL.post(clientEndPoints.getFilter, {
            filters: "Make",
            category: parentCategory?.name,
          });

          response = {
            status: result?.status,
            data: {
              data: result?.data?.data[`Make`]
                ? result?.data?.data[`Make`]
                : [],
            },
          };
        } else {
          const result = await adminBaseURL.get(
            `${adminEndPoints.category}?parent_id=${parentCategory?.id}`
          );
          console.log("respon", result?.data?.data);
          response = {
            status: result?.status === 200 ? 201 : 402,
            data: result?.data?.data,
          };
        }

        if (response?.status === 200) {
          const mainDivs = [];
          let chunkSize = 8;
          for (let i = 0; i < response?.data?.data?.length; i += chunkSize) {
            const chunk = response?.data?.data?.slice(i, i + chunkSize);
            mainDivs.push(
              <div className="grid-column" key={i}>
                {chunk.map((item, index) => (
                  <div
                    className="grid-item text-xs font-medium font-Montserrat hover:underline"
                    key={index}
                    onClick={() => HandleCategoryItemClicked(item?.value)}
                  >
                    {language === "en"
                      ? item?.name || item?.value
                      : item?.name_ar || item?.value_ar}
                  </div>
                ))}
              </div>
            );
          }

          setCategories(mainDivs.slice(0, 1));
        }

        if (response?.status === 201) {
          // const mainDivs = [];
          // let chunkSize = 8;
          // for (let i = 0; i < response?.data?.length; i += chunkSize) {
          //   const chunk = response?.data?.slice(i, i + chunkSize);
          //   mainDivs.push(
          //     <div className="grid-column" key={i}>
          //       {chunk.map((item, index) => (
          //         <div
          //           className="grid-item text-xs font-medium font-Montserrat hover:underline"
          //           key={index}
          //           onClick={() =>
          //             Handle2ndCategoryItemClicked(item, response?.data)
          //           }
          //         >
          //           {language === "en"
          //             ? item?.name || item?.value
          //             : item?.name_ar || item?.value_ar}
          //         </div>
          //       ))}
          //     </div>
          //   );
          // }
          SetCategoryValues(parentCategory, response?.data);
          // setCategories(mainDivs.slice(0, 1));
        }
      } catch (error) {
        DisplayAlert("", error);
      } finally {
        setLoading(false);
      }
    }
  };

  const HandleCategoryItemClicked = (categoryItemName) => {
    if (categoryItemName) {
      dispatch(
        setBodyDataForSummaryReducer({
          key: "Make",
          value: categoryItemName,
        })
      );
      navigate(`/car-listing/${parentCategory?.name}`);
    }
  };

  const Handle2ndCategoryItemClicked = (categoryItemName, allData) => {
    console.log("categor", categoryItemName, allData);

    SetBodyData(categoryItemName);
    if (categoryItemName?.is_parent) {
      // if (parentCategory?.id !== categoryItemName?.id) {
      tempItem = categoryItemName;
      // SetCategoryValues(categoryItemName, allData);
      // }
      GetChild(categoryItemName, allData);
      return;
    }
    let preparedBody = {};
    bodyItems?.forEach((item, index) => {
      preparedBody[`Sub Category ${index + 1}`] = item;
    });
    if (categoryItemName) {
      Object.entries(preparedBody)?.forEach((items) => {
        dispatch(
          setBodyDataForSummaryReducer({ key: items[0], value: items[1] })
        );
      });
      navigate(`/car-listing/${parentCategory?.name}`);
    }
  };
  const SetBodyData = (categoryItem) => {
    let data = null;
    if (bodyItems?.length > 0) {
      categoryData?.forEach((item, index) => {
        item?.forEach((Item) => {
          if (Item?.id === categoryItem?.id) {
            // bodyItems = bodyItems.splice(0, index);
            bodyItems[index] = categoryItem?.name;
            data = categoryItem;
          }
        });
      });
      if (!data) {
        bodyItems?.push(categoryItem?.name);
        data = null;
      }
    } else {
      bodyItems?.push(categoryItem?.name);
    }
  };
  const GetChild = async (categoryItemName, allData) => {
    try {
      setLoading(true);

      const result = await adminBaseURL.get(
        `${adminEndPoints.category}?parent_id=${categoryItemName?.id}`
      );
      if (result?.status === 200) {
        // const mainDivs = [];
        // let chunkSize = 8;
        // for (let i = 0; i < result?.data?.data?.length; i += chunkSize) {
        //   const chunk = result?.data?.data?.slice(i, i + chunkSize);
        //   mainDivs.push(
        //     <div className="grid-column" key={i}>
        //       {chunk.map((item, index) => (
        //         <div
        //           className="grid-item text-xs font-medium font-Montserrat hover:underline"
        //           key={index + 100}
        //           onClick={() => {
        //             Handle2ndCategoryItemClicked(item, result?.data?.data);
        //           }}
        //         >
        //           {language === "en"
        //             ? item?.name || item?.value
        //             : item?.name_ar || item?.value_ar}
        //         </div>
        //       ))}
        //     </div>
        //   );
        // }
        if (categoryItemName) {
          SetCategoryValues(categoryItemName, result?.data?.data);
          tempItem = null;
        }
        // setOtherData(mainDivs.slice(0, 1));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setCategories([...categories, ...otherData]);
  }, [otherData]);

  const SetCategoryValues = (singleData, allData) => {
    if (categoryData?.length > 0) {
      categoryData?.forEach((item, index) => {
        item?.forEach((Item) => {
          if (Item?.id === singleData?.id) {
            categoryData = categoryData.slice(0, index + 1);
            categoryData.push([...allData]);
            SetDisplayData();
          }
        });
      });
    } else {
      categoryData?.push([...allData]);
      SetDisplayData();
    }
  };

  const SetDisplayData = () => {
    const mainDivs = [];
    let chunkSize = 8;
    categoryData?.forEach((singleCategoeyData, index) => {
      const chunk = singleCategoeyData?.slice(0, chunkSize);
      mainDivs.push(
        <div
          className="grid-column"
          key={index}
          style={{
            borderRight:
              categoryData?.length !== index + 1 ? "1px solid grey" : "",
            paddingRight: "12px",
          }}
        >
          {chunk.map((item, index) => (
            <div
              className="grid-item text-xs font-medium font-Montserrat hover:underline"
              key={index + 100}
              onClick={() => {
                Handle2ndCategoryItemClicked(item, singleCategoeyData);
              }}
            >
              {language === "en"
                ? item?.name || item?.value
                : item?.name_ar || item?.value_ar}
            </div>
          ))}
        </div>
      );
    });

    setCategories(mainDivs);
  };

  return (
    <div className="otherContentchildMain  px-4">
      {false ? (
        <div className="h-full flex justify-center items-center">
          <Loader width={25} height={25} />
        </div>
      ) : (
        <>
          <div className="flex justify-between  items-center border-b border-gray-300 w-full py-4">
            <span className="font-Montserrat font-semibold text-sm">
              {language === "en"
                ? parentCategory.name
                : parentCategory?.name_ar}
            </span>
            <span
              className={`${
                language === "ar" && "order-[-1]"
              } text-primary font-Montserrat font-bold text-sm cursor-pointer hover:underline `}
              onClick={() => {
                let city = bodyDataForSummary?.data?.Emirates;

                dispatch(unSetFiltersValues());
                dispatch(unSetBodyDataForSummaryReducer());

                dispatch(setControlIds([null, null]));
                dispatch(setModelControlIds([null, null]));
                dispatch(
                  setBodyDataForSummaryReducer({ key: "Emirates", value: city })
                );

                navigate(`/car-listing/${parentCategory?.name}`);
              }}
            >
              {categories?.length > 0 ? (
                loading ? (
                  <Loader width="20" height="20" />
                ) : (
                  t("view_all")
                )
              ) : (
                ""
              )}
            </span>
          </div>
          <div
            className={`grid grid-flow-col items-start gap-20   overflow-hidden ${
              language === "ar" ? "rtl text-right" : "ltr text-left"
            } 
               p-4`}
          >
            {categories?.length > 0 ? (
              categories
            ) : (
              <div className="text-center text-gray-400 text-md">No Data</div>
            )}
          </div>
          <p
            onClick={() => navigate("/ads-menu")}
            className={` ${
              language === "en" ? "text-left" : "text-right"
            } text-primary hover:underline cursor-pointer font-Montserrat font-bold py-4   border-gray-300 border-t `}
          >
            {t("looking_sell")}{" "}
            {language === "en" ? parentCategory?.name : parentCategory?.name_ar}
          </p>
        </>
      )}
    </div>
  );
};

export default CategoryContent;
