import React from "react";
import { useDispatch } from "react-redux";
import { Box, TextField } from "@mui/material";
import CustomTable from "@/common/customTable/CustomTable";
import { AppDispatch, useAppSelector } from "@/store";
import { showToast } from "@/slices/toaster/toasterSlice";
import { ToasterReduxType } from "@/constants/enum";
import { selectAllReviewersList } from "@/slices/appraisal/appraisalSelectors";

import { REVIEWERS_TABLE_HEADERS, TOAST_MESSAGES } from "../sharedPerformanceReviews.constants";
import { useCancelReview, useReviewerList } from "../sharedPerformanceReviews.hooks";
import { commentTextFieldStyles } from "../sharedPerformanceReviews.styles";
import { getItemFromStorage } from "@/utils/browserStorage";
import { ISharedPerformanceReview } from "@/interfaces/pms";
import OutlinedButton from "@/common/buttons/OutlinedButton";
import ContainedButton from "@/common/buttons/ContainedButton";
import PopupStructure from "@/common/modals/PopupStructure";

export default function PerformanceReviewersList() {
  const dispatch: AppDispatch = useDispatch();
  const allReviewersList = useAppSelector(selectAllReviewersList);

  const empId = getItemFromStorage("employeeId") || '';

  const { transformedData } = useReviewerList(allReviewersList);
  const {
    isPopupOpen,
    comment,
    isCancelling,
    setComment,
    setSelectedReviewId,
    setIsPopupOpen,
    handleClose,
    handleProceed
  } = useCancelReview(dispatch, empId);

  const handleDeleteClick = (
    _event: React.MouseEvent<HTMLElement>,
    rowId: string,
    row: ISharedPerformanceReview
  ) => {
    if (row.isSubmitted) {
      dispatch(showToast({
        message: TOAST_MESSAGES.ALREADY_SUBMITTED_ERROR,
        type: ToasterReduxType.ERROR
      }));
      return;
    }

    if (row.isCancelled) {
      dispatch(showToast({
        message: TOAST_MESSAGES.ALREADY_CANCELLED_ERROR,
        type: ToasterReduxType.ERROR
      }));
      return;
    }

    setSelectedReviewId(rowId);
    setIsPopupOpen(true);
  };

  const customActions = (
    <Box display="flex" gap={2}>
      <OutlinedButton sx={{ margin: 0 }} onClick={handleClose}>
        Close
      </OutlinedButton>
      <ContainedButton
        onClick={handleProceed}
        disabled={isCancelling || !comment.trim()}
      >
        {isCancelling ? "Wait..." : "Proceed"}
      </ContainedButton>
    </Box>
  );

  return (
    <>
      <CustomTable
        data={transformedData}
        headers={REVIEWERS_TABLE_HEADERS}
        idField="sharedReviewId"
        currentSerial={1}
        iconName="deleteIcon"
        onDelete={handleDeleteClick}
      />

      <PopupStructure
        open={isPopupOpen}
        onClose={handleClose}
        title="Delete Reviewer"
        maxWidth="sm"
        customActions={customActions}
      >
        <TextField
          {...commentTextFieldStyles}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </PopupStructure>
    </>
  );
}
