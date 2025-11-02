import React, { Fragment, useState } from "react";
import { camera, cross } from "@Asset";
import { RotatingLines } from "react-loader-spinner";
import { clientBaseURL, clientEndPoints } from "@api/constants";

const FileInput = ({ id, name, className, type, handleChange }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [imageURLs, setImageURLs] = useState([]);
  // const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleFileChange = async (event) => {
    setIsLoading(true);
    const files = event.target.files;

    if (files?.length > 0) {
      try {
        const formData = new FormData();
        for (const file of files) {
          formData.append("files", file);
        }

        const response = await clientBaseURL.post(
          clientEndPoints.fileUpload,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        console.log("response of files uploaded api", response);
        const S3URLS = response?.data?.data;
        console.log("S3URLS", S3URLS);
        // Update parent state with uploaded URLs
        handleChange(S3URLS);
        const S3UrlsArray = S3URLS.split(",");
        console.log("S3 urls Array", S3UrlsArray);
        setImageURLs(S3UrlsArray);
      } catch (error) {
        console.log("Error Uploading Files", error);
      }

      setIsLoading(false);
    }
  };

  const handleDeleteImage = (index) => {
    const updatedImages = [...imageURLs];
    // const updatedFiles = [...uploadedFiles];

    // Remove the deleted image and file
    updatedImages.splice(index, 1);
    // updatedFiles.splice(index, 1);

    setImageURLs(updatedImages);
    // setUploadedFiles(updatedFiles);
    handleChange(updatedImages); // Update parent state with updated files
  };

  return (
    <>
      <label htmlFor={id} className="relative cursor-pointer">
        <input
          name={name}
          id={id}
          type={type}
          style={{ display: "none" }}
          multiple
          onChange={handleFileChange}
        />
        <div className={`flex items-center justify-center py-2 ${className}`}>
          <img src={camera} alt="camera icon" className="w-6 h-6" />
          <span className="ml-2">Add Picture</span>
        </div>
      </label>
      {isLoading && (
        <div className="flex justify-center mb-4">
          <RotatingLines
            visible={true}
            height="50"
            width="50"
            color="grey"
            strokeWidth="5"
            strokeColor="#A2B615"
            animationDuration="0.75"
            ariaLabel="rotating-lines-loading"
          />
        </div>
      )}

      {imageURLs.length > 0 && (
        <div className="flex flex-wrap">
          {imageURLs.map((url, index) => (
            <div key={index} className="relative w-48  mb-4 mx-auto">
              <img
                src={url}
                alt={`Uploaded ${index}`}
                className="w-full rounded-md mb-2"
              />
              <button
                type="button"
                className="absolute top-0 right-0 bg-white p-1 rounded-full"
                onClick={() => handleDeleteImage(index)}
              >
                <img src={cross} alt="cross icon" className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default FileInput;
