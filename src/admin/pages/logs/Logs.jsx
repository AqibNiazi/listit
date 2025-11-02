import { useEffect, useState } from "react";
import "./logs.css";
import Avatar from "../../assets/icons/Avatar.png";
import Loader from "../../../components/UI/Loader";
import { useNavigate } from "react-router-dom";
import { Pagination, Input, DatePicker } from "antd";
import moment from "moment";
import {
  GetAllLogsAPI,
  GetAllLogstoPrintAPI,
} from "../../utilities/Generaic functions/apis/logsApi";
import { exportToExcel } from "../../utilities/exportToExcel";
import DisplayAlert from "../../utilities/Generaic functions/DisplayAlert";
import { SearchOutlined } from "@ant-design/icons";
const { RangePicker } = DatePicker;

const Logs = () => {
  const [users, setUsers] = useState([]);
  const [paginationMetadata, setPaginationMetadata] = useState("");
  const [loading, setLoading] = useState(false);
  const [limitPerPage, setLimitPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [fromDate, setFromDate] = useState(undefined);
  const [toDate, setToDate] = useState(undefined);
  const [excelLoading, setExcelLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    GetAllLogs();
  }, [currentPage, fromDate, toDate]);

  const GetAllLogs = async () => {
    setLoading(true);
    let data;
    if (fromDate && toDate) {
      data = await GetAllLogsAPI(currentPage, limitPerPage, fromDate, toDate);
    } else {
      data = await GetAllLogsAPI(currentPage, limitPerPage);
    }
    if (data) {
      let meta = data?.data[0]?.metadata[0];

      setPaginationMetadata(meta);
      setUsers(data?.data[0]?.records);
    }
    setLoading(false);
  };

  const HandlePaginationChange = (data) => {
    setCurrentPage(data);
  };

  const HandleRangeChange = (data) => {
    console.log("range", data);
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
  const GetClass = (action) => {
    if (
      action === "Ad Approved" ||
      action === "Ad Reactivate" ||
      action === "Ad Activated"
    ) {
      return "text-primary";
    } else {
      return "text-[#E00028]";
    }
  };
  const ExcelExport = async () => {
    setExcelLoading(true);
    let filename = "Audit Logs";
    let obj = [];
    let result;
    if (fromDate && toDate) {
      result = await GetAllLogstoPrintAPI(fromDate, toDate);
    } else {
      result = await GetAllLogstoPrintAPI();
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
            Name: item?.createdBy[0]?.name,
            Privileges: item?.createdBy[0].privileges,
            Actions: item?.action,
            Date: item?.createdAt
              ? moment(item?.createdAt)?.format("YY/MM/DD")
              : "---",
            Time: item?.createdAt
              ? moment(item?.createdAt)?.format("HH:mm A")
              : "---",
          },
        ];
      });
    }
    setExcelLoading(false);

    exportToExcel(obj, filename);
  };

  return (
    <div className="allLogsMain mt-2">
      <div className="flex justify-between items-center pb-12 gap-8">
        <Input
          prefix={<SearchOutlined className="text-primary text-lg" />}
          className="flex-1 h-[40px]"
          placeholder="Enter Keywords"
        />
        <div className="flex gap-2 rightContainerhead">
          <button onClick={ExcelExport}>
            {excelLoading ? "Wait..." : "Export To CSV"}
          </button>
          <RangePicker onCalendarChange={HandleRangeChange} />
        </div>
      </div>
      <div className="allLogsbelow">
        <div className="allmembersBelowTop rightContainerhead">
          <h1>Audit Logs</h1>
        </div>
        <div className="allLogsBelowBottom">
          <div className="tableWrapperLogs">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Privileges</th>
                  <th>Actions</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Ad ID</th>
                </tr>
              </thead>
              <tbody>
                {!loading ? (
                  users?.length > 0 ? (
                    users?.map((items, index) => (
                      <tr key={index}>
                        <td>
                          <div className="text-left mx-[12px] font-semibold">
                            {items?.createdBy[0]?.name}
                          </div>
                        </td>
                        <td>
                          {items?.createdBy[0]?.privileges
                            ? items?.createdBy[0]?.privileges
                            : "---"}
                        </td>
                        <td className={GetClass(items?.action)}>
                          {items?.action}
                        </td>

                        <td>
                          {moment(items?.createdAt).format("DD MMM YYYY")}
                        </td>
                        <td>{moment(items?.createdAt).format("HH:mm A")}</td>
                        <td
                          onClick={() =>
                            navigate(`/admin/allAdvertisements/${items?.refId}`)
                          }
                          className="cursor-pointer"
                        >
                          View Ad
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
              showSizeChanger={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logs;
