import { useEffect, useState } from "react";
import "./allmembers.css";
import { DatePicker } from "antd";
import Avatar from "../../assets/icons/Avatar.png";
import Loader from "../../../components/UI/Loader";
import { useNavigate } from "react-router-dom";
import { Pagination, Popover } from "antd";
import moment from "moment";
import {
  AddNewAdminAPI,
  DeleteAdminAPI,
  EditAdminAPI,
  GetAllAdminsAPI,
  GetOptionsAPI,
} from "../../utilities/Generaic functions/apis/allAdminsApi";
import Verticaldosts from "../../assets/icons/verticalDots.svg";
import { Modal, Form, Input, Button, Select, Radio } from "antd";
import { useForm } from "antd/lib/form/Form";
import { adminDataState } from "../../store/slices/adminSlice";
import { useSelector } from "react-redux";

const { RangePicker } = DatePicker;

const AllMembers = () => {
  const [users, setUsers] = useState([]);
  const [paginationMetadata, setPaginationMetadata] = useState("");
  const [loading, setLoading] = useState(false);
  const [limitPerPage, setLimitPerPage] = useState(11);
  const [currentPage, setCurrentPage] = useState(1);
  const [fromDate, setFromDate] = useState(undefined);
  const [toDate, setToDate] = useState(undefined);
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [accessTypeOptions, setAccessTypeOptions] = useState([]);
  const [privilegesOptions, setPrivilegesOptions] = useState([]);
  const [AddAdminLoading, setAddAdminLoading] = useState(false);
  const [isBtnHovered, setIsBtnHovered] = useState(false);
  const [isEdit, setIsEdit] = useState("add");
  const [form] = useForm();
  const [userID, setUserID] = useState(null);
  const adminData = useSelector(adminDataState);

  useEffect(() => {
    GetAllAdmins();
  }, [currentPage, fromDate, toDate]);

  useEffect(() => {
    GetOptions();
  }, []);

  const GetOptions = async () => {
    let response = await GetOptionsAPI();
    if (response) {
      console.log("res", response);
      response?.data?.length > 0 &&
        response?.data?.forEach((item) => {
          if (item?.name === "Privileges") {
            let option = [];
            item?.options?.length > 0 &&
              item?.options?.forEach((items) => {
                option = [
                  ...option,
                  { label: items?.name, value: items?.value },
                ];
              });
            setPrivilegesOptions(option);
          }
          if (item?.name === "Access Type") {
            setAccessTypeOptions(item?.options);
          }
        });
    }
  };

  const GetAllAdmins = async () => {
    setLoading(true);
    let data;
    if (fromDate && toDate) {
      data = await GetAllAdminsAPI(currentPage, limitPerPage, fromDate, toDate);
    } else {
      data = await GetAllAdminsAPI(currentPage, limitPerPage);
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
  const showModal = (type = "add", data) => {
    if (type === "edit") {
      setUserID(data?.user_details?._id);
      let options =
        data?.user_details?.privileges &&
        data?.user_details?.privileges
          ?.split(",")
          ?.map((item) => ({ name: item, value: item }));
      let temp = data?.user_details;
      temp = { ...temp, privileges: options };
      form.setFieldsValue(temp);
      setIsEdit("edit");
      setIsModalOpen(true);
    } else {
      setIsModalOpen(true);
      setIsEdit("add");
    }
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  const emailValidationRule = {
    type: "email",
    message: "Please enter a valid email address",
  };

  const onFinishSubmit = async (formValues) => {
    if (AddAdminLoading) return;
    setAddAdminLoading(true);

    try {
      formValues = {
        ...formValues,
        privileges: Array.isArray(formValues?.privileges)
          ? formValues?.privileges?.join(",")
          : formValues?.privileges,
      };
      if (isEdit === "edit") {
        let { password, ...rest } = formValues;
        let res = await EditAdminAPI(rest, userID);
        if (res) {
          GetAllAdmins();
          handleCancel();
        }
      } else {
        let res = await AddNewAdminAPI(formValues);
        if (res) {
          GetAllAdmins();
          handleCancel();
          setUserID(null);
        }
      }
    } catch (error) {
      console.log(error);
      setAddAdminLoading(false);
    } finally {
      setAddAdminLoading(false);
    }
  };

  const DeleteAdmin = async (id, status) => {
    await DeleteAdminAPI(id, status);
    GetAllAdmins();
  };

  const GetContent = (data) => {
    let status = data?.user_details?.isActive ? false : true;
    return (
      <div>
        <div
          className="text-[14px] cursor-pointer hover:bg-slate-200 py-[6px] px-[8px]"
          onClick={() => showModal("edit", data)}
        >
          Edit
        </div>
        {adminData?.ID !== data?.user_details?._id && (
          <div
            className="text-[#DB0A0A] text-[14px] cursor-pointer hover:bg-slate-200 py-[6px] px-[8px]"
            onClick={() => DeleteAdmin(data?.user_details?._id, status)}
          >
            {data?.user_details?.isActive ? "Deactivate" : "Activate"}
          </div>
        )}
      </div>
    );
  };
  return (
    <div className="allmembersMain">
      {/* <div className="allmembersHead">
        <RangePicker />
      </div> */}
      <div className="allmembersbelow">
        <div className="allmembersBelowTop rightContainerhead">
          <h1>All Administration Members</h1>
          <div className="flex gap-2">
            <button onClick={showModal}>Add Members</button>
            <RangePicker onCalendarChange={HandleRangeChange} />
          </div>
        </div>
        <div className="allmembersBelowBottom">
          <div className="tableWrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Privileges</th>
                  <th>Access type</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {!loading ? (
                  users?.length > 0 ? (
                    users?.map((items, index) => (
                      <tr key={index}>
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
                          <div className="text-left mx-[12px] font-semibold">
                            {items?.user_details?.name}
                          </div>
                        </td>
                        <td>{items?.user_details?.email}</td>
                        <td>
                          {items?.user_details?.privileges
                            ? items?.user_details?.privileges
                            : "---"}
                        </td>
                        <td>
                          {items?.user_details?.accessType
                            ? items?.user_details?.accessType
                            : "---"}
                        </td>
                        <td>
                          {items?.user_details?.registeredAt
                            ? moment(items?.user_details?.registeredAt)?.format(
                                "YY/MM/DD"
                              )
                            : "---"}
                        </td>

                        <td className="dotsimg">
                          <Popover
                            placement="left"
                            content={GetContent(items)}
                            arrow={true}
                            trigger={"click"}
                            overlayClassName="editAdminpopover"
                          >
                            <img src={Verticaldosts} alt="dots" />
                          </Popover>
                          {/* <span
                            className="cursor-pointer"
                            onClick={() =>
                              navigate(
                                `/admin/userAdvertisements/${items?.user_details?._id}`
                              )
                            }
                          >
                            View Ads
                          </span> */}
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

      {isModalOpen && (
        <Modal
          open={isModalOpen}
          onOk={handleOk}
          onCancel={handleCancel}
          footer={false}
          className="adminModal"
        >
          <div className="">
            <h1 className="font-Montserrat text-center text-[24px]">
              {isEdit === "edit" ? "Edit Members" : "Add New Members"}
            </h1>
            <Form
              layout="vertical"
              labelCol={{ offset: 16 }}
              onFinish={onFinishSubmit}
              form={form}
            >
              <Form.Item
                label="name"
                name={"name"}
                rules={[{ required: true, message: "name is required" }]}
                className="allmemberscustomFormItem w-full"
              >
                <Input
                  placeholder="Enter Name"
                  name={"name"}
                  className="h-[40px] text-[14px]"
                />
              </Form.Item>
              <Form.Item
                label="Email Address"
                name={"email"}
                className="allmemberscustomFormItem w-full"
                rules={[
                  { required: true, message: "email is required" },
                  emailValidationRule,
                ]}
              >
                <Input
                  placeholder="Enter Name"
                  name={"email"}
                  className="h-[40px] text-[14px]"
                />
              </Form.Item>
              <Form.Item
                label="Module Access"
                name={"privileges"}
                className="allmemberscustomFormItemSelect w-full"
                rules={[
                  { required: true, message: "Module Access is required" },
                ]}
              >
                <Select
                  name={"privileges"}
                  options={privilegesOptions}
                  className="h-[40px] text-[14px]"
                  mode="multiple"
                />
              </Form.Item>
              <Form.Item
                name={"accessType"}
                className="allmemberscustomFormItem w-full"
                rules={[{ required: true, message: "Access Type is required" }]}
              >
                <Radio.Group name={"accessType"}>
                  {accessTypeOptions?.length > 0 &&
                    accessTypeOptions?.map((item, index) => (
                      <Radio value={item?.value} key={index}>
                        {item?.name}
                      </Radio>
                    ))}
                </Radio.Group>
              </Form.Item>
              {isEdit !== "edit" && (
                <Form.Item
                  label="Password"
                  name={"password"}
                  rules={[{ required: true, message: "password is required" }]}
                  className="allmemberscustomFormItem w-full"
                >
                  <Input.Password
                    placeholder="Enter Password"
                    name={"password"}
                    className="h-[40px] text-[14px]"
                  />
                </Form.Item>
              )}

              <Form.Item>
                <Button
                  htmlType="submit"
                  className="w-full bg-primary text-white font-Montserrat font-bold text-[18px] flex items-center justify-center h-[50px]"
                  onMouseEnter={() => setIsBtnHovered(true)}
                  onMouseLeave={() => setIsBtnHovered(false)}
                >
                  {AddAdminLoading ? (
                    <Loader
                      width={30}
                      height={30}
                      color={!isBtnHovered && "white"}
                    />
                  ) : isEdit === "edit" ? (
                    "Edit Member"
                  ) : (
                    "Add Member"
                  )}
                </Button>
              </Form.Item>
            </Form>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AllMembers;
