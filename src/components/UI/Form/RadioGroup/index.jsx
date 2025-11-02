import React from "react";

const RadioGroup = ({ values, className, setRadioData }) => {
  const handleChange = (e) => {
    setRadioData(e.target.value); // You can perform actions based on the selected value here
  };

  return (
    <div className={`flex ${className}`}>
      {values.map((value, index) => (
        <div className="flex items-center me-4 mb-4" key={index}>
          <input
            id={`${value}-radio`}
            type="radio"
            value={value}
            name="custom-radio"
            className="w-4 h-4"
            onChange={handleChange}
          />
          <label
            htmlFor={`${value}-radio`}
            className="ms-2 text-sm font-medium text-secondary "
          >
            {value}
          </label>
        </div>
      ))}
    </div>
  );
};

export default RadioGroup;
