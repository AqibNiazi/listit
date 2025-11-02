import React, { useEffect, useState } from "react";
import { Modal, Radio, Input, Form } from "antd";
import { GetOptionsAPI } from "../Generaic functions/apis/allAdminsApi";
import { Loader } from "../../../components/UI";
const { TextArea } = Input;

const RejectionReasonModal = ({
  openState,
  modalFunc,
  HandleRejectAd,
  btnRejectLoading,
}) => {
  const [RadioOptions, setRadioOptions] = useState([]);
  const [ishover, setIshover] = useState(false);
  const handleCancel = () => {
    modalFunc(false);
  };

  const onFinish = (values) => {
    HandleRejectAd(values);
  };
  useEffect(() => {
    GetRadioOptions();
  }, []);
  async function GetRadioOptions() {
    let result = await GetOptionsAPI();
    if (result) {
      result?.data &&
        result?.data?.length > 0 &&
        result?.data?.forEach((items) => {
          if (items?.name === "Customer Responses") {
            setRadioOptions(items?.options);
          }
        });
    } else {
      setRadioOptions([]);
    }
    console.log("radioResult", result);
  }
  return (
    <div>
      <Modal open={openState} onCancel={handleCancel} footer={null}>
        <Form onFinish={onFinish}>
          <div>
            <h1 className="text-center text-[24px] font-semibold mb-[17px]">
              Respond to AD Poster
            </h1>
            <div>
              <p className="text-[17px] mb-[25px] text-[#000000]">
                Select a reason for the disapproval
              </p>
              <Form.Item
                className="mb-0 p-0"
                name="rejectionReason"
                rules={[
                  {
                    required: true,
                    message: "Reason is required",
                  },
                ]}
              >
                <Radio.Group className="flex flex-col gap-4">
                  {RadioOptions?.length > 0 &&
                    RadioOptions?.map((childs, index) => (
                      <Radio
                        value={childs?.value}
                        className="text-[16px] text-[#000000]"
                        key={index}
                      >
                        {childs?.name}
                      </Radio>
                    ))}
                </Radio.Group>
              </Form.Item>
            </div>
            <div className="mt-[25px]">
              <div className="mb-[11px]">ADD COMMENTS</div>
              <Form.Item
                className="mb-0 p-0"
                name="rejectionComments"
                rules={[
                  {
                    required: true,
                    message: "comments are required",
                  },
                ]}
              >
                <TextArea rows={5}></TextArea>
              </Form.Item>
            </div>
            <Form.Item className="mb-0 p-0">
              <button
                type="submit"
                className="w-full py-[13px] flex justify-center items-center text-[18px] font-bold mt-[33px] bg-[#ED3F3F] text-[white] hover:text-[#ED3F3F] border-[#ED3F3F] rounded-[6px] border hover:bg-[white]"
                onMouseEnter={() => setIshover(true)}
                onMouseLeave={() => setIshover(false)}
              >
                {btnRejectLoading ? (
                  <Loader
                    width={20}
                    height={20}
                    color={ishover ? "#ED3F3F" : "white"}
                  />
                ) : (
                  "Disapprove"
                )}
              </button>
            </Form.Item>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default RejectionReasonModal;
