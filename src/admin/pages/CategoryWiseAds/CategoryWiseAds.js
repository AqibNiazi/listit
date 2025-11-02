import React, { useEffect, useState } from "react";
import "./categoryAds.css";
import { Collapse, Button, DatePicker } from "antd";
import { GetCategoriesData } from "../../utilities/Generaic functions/apis/CategoryWiseAdsAPI";
import CategoryCollapseChild from "../../components/CategoryCollapseChild/CategoryCollapseChild";
import DisplayAlert from "../../utilities/Generaic functions/DisplayAlert";
import { exportToExcel } from "../../utilities/exportToExcel";
import { Loader } from "../../../components/UI";
import { faL } from "@fortawesome/free-solid-svg-icons";
const { RangePicker } = DatePicker;

const CategoryWiseAds = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GetCategory();
  }, []);
  const GetCategory = async () => {
    setLoading(true);
    let result = await GetCategoriesData();
    if (result) {
      setCategories([...result?.data]);
    } else {
      setCategories([]);
    }
    setLoading(false);
  };

  const GetItems = () => {
    let temp = [];
    categories?.length > 0 &&
      categories?.forEach((item, index) => {
        temp.push({
          key: index,
          label: <div className="font-bold">{item?._id}</div>,
          extra: (
            <button
              onClick={(e) => ExcelExport(e, item?._id, item?.items)}
              className="rounded-[8px] bg-[#A2B6151A] text-primary py-[10px] px-[16px] text-[16px] font-bold"
            >
              Export to CSV
            </button>
          ),

          children: <CategoryCollapseChild childs={item?.items} />,
        });
      });

    return temp;
  };
  const ExcelExport = async (e, excelFileName, ExcelData) => {
    console.log("exceldata", ExcelData);
    e.stopPropagation();
    let filename = excelFileName || "";
    let obj = [];

    if (!ExcelData || !ExcelData?.length === 0) {
      DisplayAlert("", { message: "Data is empty" });
      return;
    }
    if (ExcelData && ExcelData?.length > 0) {
      ExcelData?.forEach((item) => {
        obj = [
          ...obj,
          {
            Make: item?._id,
            Count: item?.count,
          },
        ];
      });
    }

    exportToExcel(obj, filename);
  };

  const ExcelExportAll = async (event) => {
    event.stopPropagation();
    let filename = "All Categories Data";
    let obj = [];
    if (!categories || categories?.length === 0) {
      DisplayAlert("", { message: "Data is empty" });
      return;
    }
    if (categories && categories?.length > 0) {
      categories?.forEach((item) => {
        item?.items &&
          item?.items?.length > 0 &&
          item?.items?.forEach((item2) => {
            obj = [
              ...obj,
              {
                Category: item?._id,
                Make: item2?._id || "----",
                Count: item2?.count,
              },
            ];
          });
      });
    }
    console.log("Categories", obj);

    exportToExcel(obj, filename);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <Loader width={50} height={50} />
      </div>
    );
  }
  return (
    <div className="mt-[20px] categoryWiseAdMain">
      <div className="flex justify-between items-center mb-[25px]">
        <h1 className="text-primary text-[30px] font-bold">
          Category wise ads
        </h1>
        <div className="flex items-stretch gap-4">
          <button
            className="rounded-[8px] bg-[#A2B6151A] text-primary py-[10px] px-[16px] text-[16px] font-bold"
            onClick={ExcelExportAll}
          >
            Export all categories CSV
          </button>
          {/* <RangePicker /> */}
        </div>
      </div>
      <div className="categoryCollapseMain">
        {categories?.length > 0 ? (
          <Collapse
            expandIconPosition="end"
            bordered={true}
            accordion
            items={GetItems()}
          />
        ) : (
          <div className="flex justify-center items-center h-[60vh]">
            <h1 className="text-gray-400 text-lg">No Data</h1>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryWiseAds;
