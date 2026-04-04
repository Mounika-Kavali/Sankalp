/* eslint-disable react-refresh/only-export-components */
import React from "react";
import { Box, Tooltip } from "@mui/material";
import Heading from "@/common/Heading";
import OutlinedButton from "@/common/buttons/OutlinedButton";
import Icon from "@/components/icons/Icon";
import FilteredSearchData from "@/components/FilteredSearchData";

import { EmployeePageHeaderProps } from "../myTeam.types";
import { buttonGroupStyle, headerContainer, headingStyle } from "../myTeam.styles";
import { EMPLOYEE_DATA_TEXT } from "../myTeam.constants";

function EmployeePageHeader({
  searchInput,
  setSearchInput,
  isHrDepartment,
  onOpenDownloadPopup,
  onOpenUploadPopup
}:Readonly<EmployeePageHeaderProps>) {
  return (
    <Box sx={headerContainer}>
      <Heading level="h5" variant="main" align="left" sxProp={headingStyle}>
        {EMPLOYEE_DATA_TEXT}
      </Heading>
      <Box sx={buttonGroupStyle}>
        {isHrDepartment && (
        <>
          <Tooltip title="Download Template" placement="left">
            <OutlinedButton onClick={onOpenDownloadPopup}>
              <Icon name="download" fontSize="small" />
            </OutlinedButton>
          </Tooltip>
          <Tooltip title="Upload Data" placement="right">
            <OutlinedButton onClick={onOpenUploadPopup}>
              <Icon name="upload" fontSize="small" />
            </OutlinedButton>
          </Tooltip>
        </>
        )}
        <FilteredSearchData
          value={searchInput}
          setSearchInput={setSearchInput}
          variant="outlined"
          placeholder="Search by name, email, or phone"
        />
      </Box>
    </Box>
  );
}

export default React.memo(EmployeePageHeader);
