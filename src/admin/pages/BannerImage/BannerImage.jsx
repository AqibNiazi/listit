import React, { useEffect, useRef, useState } from "react";
import "./bannerimage.css";
import { Form, Input, Select } from "antd";
import camera from "../../assets/icons/camera.svg";
import toast from "react-hot-toast";
import cross from "../../assets/icons/imgcross.svg";
import {
  GetBannerDataEndpoint,
  SubmitBannerDataEndpoint,
  UploadBannerImageEndpoint,
} from "../../utilities/Generaic functions/apis/BannerImgAPi";
import { useForm } from "antd/lib/form/Form";
import Loader from "../../../components/UI/Loader";

const BannerImage = () => {
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [rawFiles, setRawFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isShowError, setIsShowError] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [form] = useForm();
  const formdata = new FormData();
  const [submitLoading, setSubmitLoading] = useState(false);

  const options = [
    { label: "Active", value: "active" },
    { label: "InActive", value: "inactive" },
  ];

  const handleClick = () => {
    fileInputRef.current.click();
  };
  useEffect(() => {
    console.log("files", files, files?.length);
  }, [files]);
  const handleFileChange = (event) => {
    if (imageLoading) return;
    const selectedFiles = event.target.files;
    if (files?.length > 0) {
      toast.error("only 1 image is allowed");
      return;
    }
    setIsShowError(true);
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      if (!file.type.startsWith("image/")) {
        toast.error(
          `File ${file.name} is not an image. Please select image files only.`
        );
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`File ${file.name} exceeds the maximum size limit of 5MB.`);
        return;
      }
      setFiles([...files, URL.createObjectURL(selectedFiles[i])]);
      UploadImage(selectedFiles[i]);
    }
  };

  const DeleteImg = (id) => {
    if (files?.length === 1) {
      setIsShowError(true);
    }
    let temp = [...files];
    let raw = [...rawFiles];
    temp.splice(id, 1);
    raw.splice(id, 1);

    setFiles([...temp]);
    setRawFiles([...raw]);
  };
  useEffect(() => {
    GetBannerData();
  }, []);
  const GetBannerData = async () => {
    setLoading(true);
    let data = await GetBannerDataEndpoint();
    if (data) {
      let imgArr = [];
      let images = data[0]?.options;
      images?.length > 0 &&
        images?.forEach((item) => {
          imgArr.push(item?.value);
        });
      setFiles([...imgArr]);
      setRawFiles([...imgArr]);
      form.setFieldsValue({ Name: data[0]?.name, Status: data[0]?.status });
    }
    setLoading(false);
  };

  const onFinish = async (values) => {
    if (submitLoading) return;
    setSubmitLoading(true);
    if (files?.length > 0 && rawFiles?.length > 0) {
      setIsShowError(false);
    } else {
      setIsShowError(true);
      return;
    }
    let options = [];
    rawFiles?.forEach((item, ind) => {
      if (ind === 0) {
        options.push({ Name: "Desktop", Value: item });
      } else {
        options.push({ Name: "Mobile", Value: item });
      }
    });
    values = { ...values, Options: options };
    await SubmitBannerDataEndpoint(values);
    setSubmitLoading(false);
  };
  const onFailed = () => {
    setIsShowError(true);
  };
  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <Loader width={50} height={50} />
      </div>
    );
  }

  const UploadImage = async (image) => {
    setImageLoading(true);
    formdata.append("files", image);
    let data = await UploadBannerImageEndpoint(formdata);
    if (data) {
      setRawFiles([...rawFiles, data]);
    }
    setImageLoading(false);
  };
  return (
    <div className="bannerImageMain">
      <div className="mb-[5px]">
        <h1 className="text-primary text-[30px] font-bold">Banner Image</h1>
      </div>
      <div className="py-[15px] px-[40px]">
        <Form
          layout="vertical"
          className="w-full"
          form={form}
          onFinish={onFinish}
          onFinishFailed={onFailed}
        >
          <Form.Item
            label="English Title"
            rules={[{ required: true, message: "English title is required" }]}
            name={"Name"}
          >
            <Input className="h-[36px]" disabled={true} />
          </Form.Item>

          <div className="flex gap-x-8 items-center flex-wrap">
            <div
              className="flex mt-p[40px] mb-[40px] justify-center items-center w-[173px] h-[173px] bg-[#EBEBEB] rounded-[10px] cursor-pointer"
              onClick={handleClick}
            >
              {imageLoading ? (
                <Loader width={20} height={20} />
              ) : (
                <div className="flex flex-col items-center">
                  <img src={camera} alt="camera" />
                  <p className="text-[14px] font-bold text-[231F20]">
                    Add Pictures
                  </p>
                  <p className="text-[12px] text-[231F20]">No File Chosen</p>
                  <p className="text-[12px] text-[231F20]">max size: 5mb</p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleFileChange}
                ref={fileInputRef}
              />
            </div>
            {files &&
              files?.length > 0 &&
              files?.map((item, ind) => (
                <div
                  key={ind}
                  className="relative flex mt-p[40px] mb-[40px] w-[173px] h-[173px] rounded-[10px]"
                >
                  <img
                    src={item}
                    alt="selected"
                    className="w-full h-full object-cover rounded-[10px]"
                  />
                  <img
                    src={cross}
                    alt="cross"
                    className="absolute top-1 right-1 cursor-pointer"
                    onClick={() => DeleteImg(ind)}
                  />
                </div>
              ))}
          </div>
          {isShowError && files?.length === 0 && (
            <span className="text-red-500 mb-4">
              Please select banner images
            </span>
          )}
          <Form.Item
            label="Status"
            rules={[{ required: true, message: "status is required" }]}
            name={"Status"}
          >
            <Select className="h-[36px]" options={options} />
          </Form.Item>
          <div className="flex gap-4 items-center mt-[25px]">
            <button
              type="submit"
              className="flex justify-center items-center py-[8px] w-[120px] bg-[#A2B615] text-white rounded-[16px] text-[18px] border border-spacing-2 border-[#9b9e81]"
              disabled={imageLoading ? true : false}
            >
              {submitLoading ? "Saving..." : "Submit"}
            </button>

            <button
              type="button"
              className="py-[8px] w-[120px] rounded-[16px] text-[18px] border
            border-spacing-2 border-[9A9AB0] hover:text-primary
            hover:border-primary"
              onClick={() => {
                GetBannerData();
              }}
              disabled={imageLoading ? true : false}
            >
              Cancel
            </button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default BannerImage;
