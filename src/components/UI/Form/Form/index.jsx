import React from "react";

const Form = ({ children, onSubmit, className, encType }) => {
  return (
    <form
      className={`w-full ${className}`}
      onSubmit={onSubmit}
      encType={encType}
    >
      {children}
    </form>
  );
};

export default Form;
