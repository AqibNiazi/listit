import React from "react";

const SearchInput = ({ placeholder, handleChange }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center w-full md:w-96  border border-[#C4C4C4] rounded">
      <div className="relative flex items-center w-full h-full px-2 py-2 rounded focus-within:shadow-lg bg-white overflow-hidden">
        <div className="grid place-items-center h-full w-12 text-secondary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 xs:h-6 xs:w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          className="peer h-full w-full outline-none text-sm pr-2 placeholder:text-xs xs:placeholder:text-sm md:placeholder:text-lg"
          type="search"
          id="search"
          placeholder={placeholder}
          onChange={handleChange}
        />
      </div>
    </div>
  );
};

export default SearchInput;
