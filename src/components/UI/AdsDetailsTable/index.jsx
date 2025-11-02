import React from "react";

const AdsDetailsTable = ({ details }) => {
  return (
    <div className="relative w-full">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500">
        <tbody className="">
          {details?.map(
            (item, index) =>
              item.label &&
              item.value && ( // Check if both label and value are truthy
                <tr key={index} className="border-b">
                  <th
                    scope="row"
                    className="w-4/12 px-1 py-3 xs:px-6 xs:py-4 font-semibold font-Montserrat md:text-base text-[12px] xs:text-sm text-secondary whitespace-nowrap "
                  >
                    {item.label}
                    {/* <span>{space}</span> */}
                  </th>
                  <td
                    className="px-3 xs:py-3 xs:px-6 py-4 w-8/12 font-light font-Montserrat text-[12px] md:text-base xs:text-sm
                   text-secondary whitespace-nowrap text-wrap"
                  >
                    {/* {item.value} */}
                    {item.value.split(",").join(", ")}
                  </td>
                </tr>
              )
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdsDetailsTable;
