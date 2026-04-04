import { useState } from "react";
import { Typography } from "@mui/material";
import { useEmpPerformanceReviewers } from "../summaryTab.hooks";
import { sectionTitleStyles } from "../summaryTab.styles";
import PopupStructure from "@/common/modals/PopupStructure";
import CustomTable from "@/common/customTable/CustomTable";
import { SHARED_PERFORMANCE_DETAILS_TITLE, SHARED_PERFORMANCE_MODAL_TITLE, SHARED_PERFORMANCE_TABLE_HEADERS } from "../summaryTab.constants";
import { SHARED_PERFORMANCE_REVIEW_FIELDS } from "@/constants/modules/pms.constants";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";
import { GradientButton } from "../../../goalsDetails.styles";

function EmpPerformanceReviewers() {
  const { transformedData } = useEmpPerformanceReviewers();
  const titleFontSize = useResponsiveFontSizes("0.7em");
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <GradientButton onClick={handleOpen} sx={{ fontSize: titleFontSize }}>
        View Shared Reviewers
      </GradientButton>

      <PopupStructure
        open={open}
        onClose={handleClose}
        maxWidth="md"
        title={SHARED_PERFORMANCE_MODAL_TITLE}
        closeButtonText="Close"
      >
        <Typography variant="h5" sx={sectionTitleStyles(titleFontSize)}>
          {SHARED_PERFORMANCE_DETAILS_TITLE}
        </Typography>

        <CustomTable
          data={transformedData}
          headers={SHARED_PERFORMANCE_TABLE_HEADERS}
          idField={SHARED_PERFORMANCE_REVIEW_FIELDS.SHARED_REVIEW_ID}
          currentSerial={1}
          isEditDisabled={false}
          isDeleteDisabled={false}
        />
      </PopupStructure>
    </>
  );
}
export default EmpPerformanceReviewers;
