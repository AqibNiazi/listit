import React, { useEffect, useState } from "react";
import "./emailtemplate.css";
import {
  EditEmailTemplateEndpoint,
  GetEmailTemplateEndpoint,
} from "../../utilities/Generaic functions/apis/EmailTemplateAPI";
import { EditOutlined } from "@ant-design/icons";
import Loader from "../../../components/UI/Loader/index";
import { Modal } from "antd";
import EditEmailTemplate from "../../utilities/modals/EditEmailTemplate";
const EmailTemplate = () => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activationLoading, setActivationLoading] = useState(false);
  const [selectedid, setSelectedID] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const showModal = (data) => {
    setIsModalOpen(true);
    setSelectedTemplate(data);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setSelectedTemplate(null);
  };

  useEffect(() => {
    GetAllTemplates();
  }, []);
  const GetAllTemplates = async () => {
    setLoading(true);
    let result = await GetEmailTemplateEndpoint();
    if (result?.data || result?.data?.length > 0) {
      setTemplates([...result?.data]);
    } else {
      setTemplates([]);
    }
    setLoading(false);
  };

  const handleToggleActive = async (data) => {
    if (activationLoading) return;
    setActivationLoading(true);
    setSelectedID(data?._id);
    await EditEmailTemplateEndpoint(data);
    setActivationLoading(false);
    setSelectedID(null);

    GetAllTemplates();
  };
  return (
    <div className="emailtemplateMain">
      <div className="mb-[5px]">
        <h1 className="text-primary text-[30px] font-bold">Email Template</h1>
      </div>
      <div className="tableWrapperEmail">
        <table>
          <thead>
            <tr>
              <th>Template Name</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Active/Inactive</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {!loading ? (
              templates?.length > 0 ? (
                templates?.map((items, index) => (
                  <tr key={index}>
                    <td className="usersnamecolumn border-none outline-none">
                      <div className="text-left mx-[12px] gap-2 font-semibold flex items-center">
                        <img
                          src={items?.photo}
                          alt="no profile"
                          className="w-[26px] h-[26px]"
                        />
                        {items?.type}
                      </div>
                    </td>
                    <td>{items?.subject}</td>
                    <td>{items?.isActive ? "Active" : "InActive"}</td>
                    <td className="">
                      <button
                        onClick={() => handleToggleActive(items)}
                        className={`m-[auto] text-white cursor-pointer py-[11px] w-[130px] flex justify-center items-center text-[14px]  ${
                          !items?.isActive ? "bg-[#A2B615]" : "bg-[#ED3F3F]"
                        }`}
                      >
                        {activationLoading && selectedid === items?._id ? (
                          <Loader width={20} height={20} color={"white"} />
                        ) : items?.isActive ? (
                          "Deactivate"
                        ) : (
                          "Activate"
                        )}
                      </button>
                    </td>
                    <td>
                      <button
                        className="m-[auto] gap-[2px] flex justify-center items-center py-[11px] text-[14px] bg-[#0085FF] text-white w-[130px]"
                        onClick={() => showModal(items)}
                      >
                        <EditOutlined className="text-[white]" />
                        Edit
                      </button>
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
      {isModalOpen && (
        <Modal open={isModalOpen} onCancel={handleCancel} footer={null}>
          <EditEmailTemplate
            handleCancel={handleCancel}
            selectedTemplate={selectedTemplate}
            GetAllTemplates={GetAllTemplates}
          />
        </Modal>
      )}
    </div>
  );
};

export default EmailTemplate;
