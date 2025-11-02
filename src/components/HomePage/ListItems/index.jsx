import React, { Fragment } from "react";
const ListItems = ({ items }) => {
  return (
    <Fragment>
      {items?.map((items, index) => (
        <div className="flex flex-col text-center" key={index}>
          <p className="text-primary font-semibold text-xl mb-2">
            {items?.label}
          </p>
          <p className="font-semibold text-2xl text-secondary">
            {items?.value}
          </p>
        </div>
      ))}
    </Fragment>
  );
};

export default ListItems;
