import React from "react";
import SearchBar from '../common/SearchBar';
import { PERFORMANCE_OVERVIEW_STRINGS } from '../constants/modules/performanceOverview';
import { FilteredSearchDataProps } from "../interfaces/employeePerformanceInterface";

function FilteredSearchData({
  value,
  setSearchInput,
  placeholder = PERFORMANCE_OVERVIEW_STRINGS.SEARCH_BAR_PLACEHOLDER,
  width = PERFORMANCE_OVERVIEW_STRINGS.SEARCH_BAR_DEFAULT_WIDTH,
  variant = PERFORMANCE_OVERVIEW_STRINGS.SEARCH_BAR_DEFAULT_VARIANT
}: Readonly<FilteredSearchDataProps>) {
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(event.target.value);
  };

  return (
    <SearchBar
      value={value ?? PERFORMANCE_OVERVIEW_STRINGS.SEARCH_BAR_DEFAULT_VALUE}
      onChange={handleSearchChange}
      placeholder={placeholder}
      width={width}
      variant={variant}
    />
  );
}

export default FilteredSearchData;
