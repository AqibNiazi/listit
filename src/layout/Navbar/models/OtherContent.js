import React, { useEffect, useState } from "react";
import DisplayAlert from "../../../admin/utilities/Generaic functions/DisplayAlert";
import { adminBaseURL, adminEndPoints } from "@api/constants";
import { useNavigate } from "react-router-dom";
import { clientBaseURL } from "../../../api/constants";
import Loader from "../../../components/UI/Loader";
import { useDispatch } from "react-redux";
import { setBodyDataForSummaryReducer } from "../../../store/adsDataSlice";

const OtherContent = ({
  shouldShowOtherContent,
  hovertedCategoryData,
  parentCategory,
}) => {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  useEffect(() => {
    GetCategoryData();
  }, [hovertedCategoryData]);

  const GetCategoryData = async () => {
    if (shouldShowOtherContent) {
      setLoading(true);
      try {
        let response;
        if (parentCategory === "Cars") {
          let result = await clientBaseURL.post("/api/vehicles/get-filters", {
            filters: "Make",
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
          response = await adminBaseURL.get(
            `${adminEndPoints.category}?parent_id=${hovertedCategoryData?.id}`
          );
        }

        if (response?.status === 200) {
          const mainDivs = [];
          let chunkSize = 14;
          for (let i = 0; i < response?.data?.data?.length; i += chunkSize) {
            const chunk = response?.data?.data?.slice(i, i + chunkSize);
            mainDivs.push(
              <div className="grid-column" key={i}>
                {chunk.map((string, index) => (
                  <div
                    className="grid-item text-xs font-medium font-Montserrat hover:underline"
                    key={index}
                    onClick={() => HandleCategoryItemClicked(string?.value)}
                  >
                    {string?.name || string?.value}
                  </div>
                ))}
              </div>
            );
          }

          setCategories(mainDivs);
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
      navigate(`/car-listing/${parentCategory}`);
    }
  };

  return (
    <div className="otherContentchildMain  px-4">
      {loading ? (
        <div className="h-full flex justify-center items-center">
          <Loader width={25} height={25} />
        </div>
      ) : (
        <>
          <div className="flex justify-between py-[9px] items-center border-b-[1px] border-[#C4C4C4] w-full">
            <span className="font-Montserrat font-semibold text-[13px]">
              {parentCategory}
            </span>
            <span
              className="text-primary font-Montserrat font-bold text-[14px] cursor-pointer hover:underline"
              onClick={() => navigate(`/car-listing/${parentCategory}`)}
            >
              View all
            </span>
          </div>
          <div className="otherModalContent">{categories}</div>
        </>
      )}
    </div>
  );
};

export default OtherContent;
