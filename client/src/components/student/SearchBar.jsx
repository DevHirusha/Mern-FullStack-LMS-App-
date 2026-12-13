import React, { useState, useEffect } from "react";
import { FaMagnifyingGlass, FaXmark } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const SearchBar = ({ data = "" }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState(data);

  useEffect(() => {
    setSearch(data || "");
  }, [data]);

  const handleSearch = () => {
    const value = search.trim();

    if (value) {
      navigate(`/course-list/${encodeURIComponent(value)}`);
    } else {
      navigate("/course-list");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-5">
      <div className="group flex items-center gap-3 rounded-full border border-gray-200 bg-white p-2 shadow-sm transition-all duration-300 focus-within:border-green-500 focus-within:shadow-lg focus-within:shadow-green-100 hover:border-green-300">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-50 text-lg text-green-600">
          <FaMagnifyingGlass />
        </div>

        <input
          type="text"
          placeholder="Search for courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleKeyDown}
          className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400 sm:text-base"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
          >
            <FaXmark />
          </button>
        )}

        <button
          type="button"
          onClick={handleSearch}
          className="shrink-0 rounded-full bg-green-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-green-700 hover:shadow-md sm:px-7"
        >
          Search
        </button>
      </div>

      <p className="mt-3 text-center text-xs text-gray-400">
        Find your next course and start learning today.
      </p>
    </div>
  );
};

export default SearchBar;
