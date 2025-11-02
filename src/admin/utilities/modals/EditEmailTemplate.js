import React, { useEffect, useState } from "react";
import { Form, Input } from "antd";
import TextEditor from "../../components/Editor/TextEditor";
import { useForm } from "antd/lib/form/Form";
import { EditEmailTemplateEndpoint } from "../Generaic functions/apis/EmailTemplateAPI";
import Loader from "../../../components/UI/Loader";
const { TextArea } = Input;

const EditEmailTemplate = ({
  handleCancel,
  selectedTemplate,
  GetAllTemplates,
}) => {
  const [bodyText, setBodyText] = useState("");
  const [bodyTextAr, setBodyTextAr] = useState("");
  const [isShowBodyError, setBodyError] = useState(false);
  const [isShowBodyArError, setBodyArError] = useState(false);
  const [form] = useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    if (loading) return;
    if (!bodyText && !bodyTextAr) {
      setBodyError(true);
      setBodyArError(true);
      return;
    }
    setLoading(true);
    values = {
      ...values,
      body: bodyText,
      bodyAr: bodyTextAr,
      _id: selectedTemplate?._id,
      isActive: !selectedTemplate?.isActive,
    };
    await EditEmailTemplateEndpoint(values);
    GetAllTemplates();
    handleCancel();
    setLoading(false);
  };
  const onFailed = () => {
    if (!bodyText) {
      setBodyError(true);
    }
    if (!bodyTextAr) {
      setBodyArError(true);
    }
  };
  useEffect(() => {
    console.log("sele", selectedTemplate);
    if (selectedTemplate) {
      form.setFieldsValue({
        type: selectedTemplate?.type,
        subject: selectedTemplate?.subject,
        subjectAr: selectedTemplate?.subjectAr,
        notificationBody: selectedTemplate?.notificationBody,
        notificationBodyAr: selectedTemplate?.notificationBodyAr,
      });
      setBodyText(selectedTemplate?.body);
      setBodyTextAr(selectedTemplate?.bodyAr);
    }
  }, [selectedTemplate]);
  return (
    <div className="mt-6">
      <h1 className="text-[24px] text-center font-semibold">
        Email Template Settings
      </h1>
      <div className="mt-8">
        <Form
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFailed}
          labelCol={{ offset: 16 }}
          form={form}
        >
          <Form.Item
            label="Template Name"
            className="p-0 m-0 w-full mt-2"
            name={"type"}
            rules={[{ required: true, message: "Template name is required" }]}
          >
            <Input className="h-[36px]" disabled={true} />
          </Form.Item>
          <Form.Item
            label="Subject"
            className="p-0 m-0 w-full mt-4"
            name={"subject"}
            rules={[{ required: true, message: "Subject is required" }]}
          >
            <Input className="h-[36px]" />
          </Form.Item>
          <Form.Item
            label="Subject (arabic)"
            className="p-0 m-0 w-full mt-4"
            name={"subjectAr"}
            rules={[{ required: true, message: "Subject arabic is required" }]}
          >
            <Input className="h-[36px] py-[12px!important]" dir="rtl" />
          </Form.Item>
          <Form.Item
            label="Body"
            className="p-0 m-0 w-full mt-4"
            name={"body"}
            // rules={[{ required: false, message: "Body is required" }]}
          >
            {/* <Input /> */}
            <TextEditor
              lang={"en"}
              setBodyText={setBodyText}
              setBodyError={setBodyError}
              initValue={bodyText}
            />
          </Form.Item>
          {isShowBodyError && !bodyText && (
            <span className="text-[red]">Body text is required</span>
          )}
          <Form.Item
            label="Body (arabic)"
            className="p-0 m-0 w-full mt-4"
            name={"bodyAr"}
          >
            {/* <Input /> */}
            <TextEditor
              lang={"ar"}
              setBodyText={setBodyTextAr}
              setBodyError={setBodyArError}
              initValue={bodyTextAr}
            />
          </Form.Item>
          <Form.Item
            label="Notification Body"
            className="p-0 m-0 w-full mt-4"
            name="notificationBody"
            rules={[
              { required: true, message: "notification body is required" },
            ]}
          >
            <TextArea rows={4} placeholder="Notification Body"></TextArea>
          </Form.Item>
          <Form.Item
            label="Notification Body (arabic)"
            className="p-0 m-0 w-full mt-4"
            name="notificationBodyAr"
            rules={[
              {
                required: true,
                message: "notification body arabic is required",
              },
            ]}
          >
            <TextArea
              rows={4}
              placeholder="Notification body arabic"
            ></TextArea>
          </Form.Item>
          {isShowBodyArError && !bodyTextAr && (
            <span className="text-[red]">Body arabic text is required</span>
          )}
          <div className="mt-[48px] flex justify-center items-center gap-4">
            <button
              className="py-[8px] w-[120px] rounded-[16px] text-[18px] border border-spacing-2 border-[9A9AB0] hover:text-primary hover:border-primary"
              type="button"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex justify-center items-center py-[8px] w-[120px] bg-[#A2B615] text-white rounded-[16px] text-[18px] border border-spacing-2 border-[#A2B615]"
            >
              {loading ? (
                <Loader width={20} height={20} color={"white"} />
              ) : (
                "Save"
              )}
            </button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default EditEmailTemplate;
