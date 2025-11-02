import React, { useEffect } from "react";

const OTPInput = ({ className, onInputChange }) => {
  const inputRefs = Array.from({ length: 5 }, () => React.createRef());

  const handleInputChange = (index, e) => {
    const input = e.target;
    const value = input.value.trim();

    // If the value is entered and there's a next input, focus it
    if (value && value.length === 1 && value !== " ") {
      if (index < inputRefs.length - 1) {
        inputRefs[index + 1].current.focus();
      }
    }

    onInputChange(index, value);
  };

  useEffect(() => {
    // Focus the first input when the component mounts
    if (inputRefs.length > 0 && inputRefs[0].current) {
      inputRefs[0].current.focus();
    }
  }, []); // Empty dependency array to run the effect only once

  return (
    <div className={`flex justify-between w-full ${className}`}>
      {inputRefs.map((inputRef, index) => (
        <input
          key={index}
          ref={inputRef}
          maxLength={1}
          onChange={(e) => handleInputChange(index, e)}
          className="border-b-2 border-black md:w-10  w-8  focus:outline-none text-center text-lg font-semibold"
        />
      ))}
    </div>
  );
};

export default OTPInput;
