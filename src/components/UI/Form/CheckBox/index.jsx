import React, { useState } from "react";
import Checkbox from "@mui/joy/Checkbox";

const CheckBox = ({ id, options, className, handleChange }) => {
  const [showMore, setShowMore] = useState(false);
  // const [selectedOption, setSelectedOption] = useState(null);

  const handleToggleShowMore = () => {
    setShowMore(!showMore);
  };

  const handleCheckBoxChange = (e, option) => {
    // setSelectedOption(option);
    handleChange(e, option.value); // Pass the selected value to the parent component
  };

  const initialOptions = options.slice(0, 10);
  const extraOptions = options.slice(10);

  return (
    <div className={`relative ${className} w-full border rounded-sm`}>
      <div className="flex justify-between items-center border-b border-gray-400 border-opacity-70 hover:border-gray-700 p-2">
        <div className="text-base font-medium text-gray-500">{id}</div>
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleToggleShowMore}
            className="flex items-center text-red-500 focus:outline-none"
          >
            <span className="mr-1">{showMore ? "Show Less" : "Show More"}</span>
            <svg
              className={`w-2.5 h-2.5 mt-1 transition-transform transform text-red-500 ${
                showMore ? "rotate-[-180]" : ""
              }`}
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 10 6"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={showMore ? "M1 5l4-4 4 4" : "M1 1l4 4 4-4"}
              />
            </svg>
          </button>
        </div>
      </div>
      <div className="flex flex-wrap">
        {initialOptions.map((option, index) => (
          <div key={`${id}-initial-${index}`} className="w-1/2 p-2">
            <Checkbox
              label={option.label}
              onChange={(e) => handleCheckBoxChange(e, option)}
            />
          </div>
        ))}
      </div>
      {showMore && (
        <div className="border-t border-gray-400 border-opacity-70 hover:border-gray-700 py-2 flex flex-wrap">
          {extraOptions.map((option, index) => (
            <div key={`${id}-initial-${index}`} className="w-1/2 p-2">
              <Checkbox
                label={option.label}
                onChange={(e) => handleCheckBoxChange(e, option)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CheckBox;
