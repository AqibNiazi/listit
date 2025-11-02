import React from "react";

const TextInput = ({
  label,
  type,
  name,
  id,
  placeholder,
  value,
  onBlur,
  onChange,
  className, // Classname to override text color
  required,
  errors,
  touched,
}) => {
  return (
    <div className={`${errors && touched ? "mb-0" : "mb-4"}`}>
      <label
        htmlFor={id}
        className={`${
          errors && touched ? "text-red-500" : "text-white "
        } block mb-1 text-lg font-medium font-Montserrat`}
      >
        {label}
      </label>
      <input
        type={type}
        name={name}
        id={id}
        value={value}
        onBlur={onBlur}
        onChange={onChange}
        className={`${
          errors && touched
            ? "border border-red-500"
            : "border border-gray-300 focus:border-primary "
        } p-3 bg-white autofill:bg-white font-Montserrat  text-secondary outline-none block ${className}`}
        placeholder={placeholder}
        required={required}
      />
      {errors && touched && (
        <p className="text-red-500 text-sm font-Montserrat ml-1 mt-1">
          {errors}
        </p>
      )}
    </div>
  );
};

export default TextInput;
