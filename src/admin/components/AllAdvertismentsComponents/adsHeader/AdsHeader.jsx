import React from "react";
import "./adsheader.css";
import { DatePicker } from "antd";
import { useParams } from "react-router-dom";

const { RangePicker } = DatePicker;

const AdsHeader = () => {
  const { id } = useParams();

  return (
    <div className="adsHeaderMain">
      <div className="rightContainerhead">
        <h1>{id === "reported" ? "Reported" : "All"} Advertisements</h1>
      </div>
      {/* <RangePicker /> */}
    </div>
  );
};

export default AdsHeader;
