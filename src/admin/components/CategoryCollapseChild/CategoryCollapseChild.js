import React from "react";

const CategoryCollapseChild = ({ childs }) => {
  if (!childs || childs?.length === 0) {
    return (
      <div className="w-full flex justify-center items-center py-[22px]">
        No Data
      </div>
    );
  }
  return (
    <div className="grid grid-cols-4">
      {childs &&
        childs?.length > 0 &&
        childs?.map((item) => (
          <div className="border border-spacing-1 py-[15px] px-[20px] text-[16px] font-semibold text-[#231F20]">
            {item?._id} ({item.count})
          </div>
        ))}
    </div>
  );
};

export default CategoryCollapseChild;
