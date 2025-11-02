import React, { useEffect, useState } from "react";
import "./users.css";
import { DatePicker } from "antd";
import {
  GetUsersAllDataAPI,
  GetUsersAPI,
} from "../../utilities/Generaic functions/apis/userAPi";
import Verticaldosts from "../../assets/icons/verticalDots.svg";
import Avatar from "../../assets/icons/Avatar.png";
import Loader from "../../../components/UI/Loader";
import { useNavigate } from "react-router-dom";

import { Pagination } from "antd";
import moment from "moment";
import { exportToExcel } from "../../utilities/exportToExcel";
import DisplayAlert from "../../utilities/Generaic functions/DisplayAlert";
const { RangePicker } = DatePicker;

const Users = () => {
  const [users, setUsers] = useState([]);
  const [paginationMetadata, setPaginationMetadata] = useState("");
  const [loading, setLoading] = useState(false);
  const [limitPerPage, setLimitPerPage] = useState(11);
  const [currentPage, setCurrentPage] = useState(1);
  const [fromDate, setFromDate] = useState(undefined);
  const [toDate, setToDate] = useState(undefined);
  const [excelLoading, setExcelLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    GetAllUsers();
  }, [currentPage, fromDate, toDate]);

  const GetAllUsers = async () => {
    setLoading(true);
    let data;
    if (fromDate && toDate) {
      data = await GetUsersAPI(currentPage, limitPerPage, fromDate, toDate);
    } else {
      data = await GetUsersAPI(currentPage, limitPerPage);
    }
    if (data) {
      let meta = data?.data[0]?.metadata[0];

      setPaginationMetadata(meta);
      setUsers(data?.data[0]?.records);
    }
    setLoading(false);
  };
  function GetUsers(arr, status) {
    let count = 0;
    let res = arr?.forEach((item) => {
      if (item?.status === status) {
        count = item?.count;
      }
    });
    return count;
  }

  const HandlePaginationChange = (data) => {
    setCurrentPage(data);
  };

  const HandleRangeChange = (data) => {
    if (data?.length > 0 && data[0] && data[1]) {
      let fromdate = moment(data[0]?.$d).format("YYYY-MM-DD");
      let todate = moment(data[1]?.$d).format("YYYY-MM-DD");

      setFromDate(fromdate);
      setToDate(todate);
    } else {
      setFromDate(undefined);
      setToDate(undefined);
    }
  };

  const ExcelExport = async () => {
    setExcelLoading(true);
    let filename = "All Web Users";
    let obj = [];
    let result;
    if (fromDate && toDate) {
      result = await GetUsersAllDataAPI(fromDate, toDate);
    } else {
      result = await GetUsersAllDataAPI();
    }
    if (!result?.data) {
      setExcelLoading(false);
      DisplayAlert("", { message: "Data is empty" });

      return;
    }
    if (result?.data?.length > 0) {
      result?.data?.forEach((item) => {
        obj = [
          ...obj,
          {
            Name: item?.user_details?.name,
            Email: item?.user_details?.email,
            "Ads Posted": item?.totalAds,
            "Joining Date": item?.user_details?.registeredAt
              ? moment(item?.user_details?.registeredAt)?.format("YY/MM/DD")
              : "---",
            "Mobile No": item?.user_details?.phoneNumber || "---",
          },
        ];
      });
    }
    setExcelLoading(false);

    exportToExcel(obj, filename);
  };

  return (
    <div className="usersMain">
      <div className="usersHead">
        <div className="rightContainerhead">
          <h1>All Web Users ({users?.length > 0 ? users?.length : 0})</h1>
        </div>
        <div className="flex">
          <button
            className="mr-4 py-[10px] px-[16px] rounded-[8px] text-primary bg-lightPrimary font-Montserrat text-[16px] font-bold"
            onClick={ExcelExport}
          >
            {excelLoading ? "Wait..." : "Export to Excel"}
          </button>
          <RangePicker onCalendarChange={HandleRangeChange} />
        </div>
      </div>
      <div className="usersBottom">
        <div className="tableWrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Ads Posted</th>
                {/* <th>Active</th> */}
                <th>Joining Date</th>
                <th>Mobile No.</th>
                {/* <th>Pending</th>
                <th>Deleted</th>
                <th>Expired</th> */}

                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {!loading ? (
                users?.length > 0 ? (
                  users?.map((items) => (
                    <tr key={items?._id}>
                      <td className="usersnamecolumn border-none outline-none">
                        {/* <span className="border-none outline-none">
                          {" "}
                          {items?.user_details?.profilePicture ? (
                            <img
                              src={items?.user_details?.profilePicture}
                              className="outline-none border-none"
                            />
                          ) : (
                            <img
                              src={Avatar}
                              className="outline-none border-none"
                            />
                          )}
                        </span> */}
                        <div className="font-semibold text-left mx-[12px]">
                          {items?.user_details?.name}
                        </div>
                      </td>
                      <td>{items?.user_details?.email}</td>
                      <td>{items?.totalAds}</td>
                      <td>
                        {items?.user_details?.registeredAt
                          ? moment(items?.user_details?.registeredAt)?.format(
                              "YY/MM/DD"
                            )
                          : "---"}
                      </td>

                      <td>{items?.user_details?.phoneNumber || "---"}</td>
                      {/* <td>{GetUsers(items?.statuses, "Active")}</td> */}
                      {/* <td>{GetUsers(items?.statuses, "Pending")}</td>
                    <td>{GetUsers(items?.statuses, "Deleted")}</td>
                    <td>{GetUsers(items?.statuses, "Expired")}</td> */}
                      <td className="dotsimg">
                        {/* <img src={Verticaldosts} alt="dots" /> */}
                        <span
                          className="cursor-pointer"
                          onClick={() =>
                            navigate(
                              `/admin/userAdvertisements/${items?.user_details?._id}`
                            )
                          }
                        >
                          View Ads
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={"8"}> No Data</td>
                  </tr>
                )
              ) : (
                <tr>
                  <td colSpan={"6"} className="">
                    <span>
                      {/* <Loader width={40} height={40} /> */}
                      Loading...
                    </span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="usersPagination">
          <Pagination
            total={
              paginationMetadata?.totalRecords &&
              Number(paginationMetadata?.totalRecords)
            }
            current={paginationMetadata?.page ? paginationMetadata?.page : 1}
            pageSize={limitPerPage}
            onChange={HandlePaginationChange}
          />
        </div>
      </div>
    </div>
  );
};

export default Users;
