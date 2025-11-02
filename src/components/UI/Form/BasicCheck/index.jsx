import React from "react";

const BasicCheckBox = ({ label, id, className }) => {
  return (
    <div className="flex items-center">
      <input
        defaultChecked=""
        id={id}
        type="checkbox"
        defaultValue=""
        className={`${className} text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary`}
      />
      <label htmlFor={id} className="ms-2 text-sm font-medium text-gray-400">
        {label}
      </label>
    </div>
  );
};

export default BasicCheckBox;
