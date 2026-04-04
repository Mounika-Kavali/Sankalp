import React from "react";
import { Box } from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import ContainedButton from "@/common/buttons/ContainedButton";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";
import useResponsiveSpacing from "@/hooks/useResponsiveSpacing";

import { GoalsHeaderActionsButtonsProps } from "../goalsHeader.types";
import { headerButtonStyles } from "../goalsHeader.styles";

function GoalsHeaderActionsButtons({
  appraisalData,
  isEmployeeAppraisalForm,
  isSharedEmployeeAppraisalForm,
  isMainAppraiser,
  nextQuarterForApproval,
  onSubmitToAppraiser,
  onApproveClick,
  onQuarterApproveClick,
  onRejectClick,
  isAtLeastOneFeedbackGiven,
  onShareRatingsClick,
  onStartSelfRating,
  onShareAppraisalModal
}: Readonly<GoalsHeaderActionsButtonsProps>) {
  const isCompetencyUpdatedForResubmit = useSelector(
    (state: RootState) => state.appraisalButton.isCompetencyUpdatedForResubmit
  );

  const buttonFontSize = useResponsiveFontSizes("0.6rem");
  const buttonSpacing = useResponsiveSpacing({
    baseMargin: '4px',
    basePaddingTop: '6px',
    basePaddingRight: '12px',
    basePaddingBottom: '6px',
    basePaddingLeft: '12px'
  });

  if (!appraisalData) {
    return null;
  }

  const showManagerActions: boolean = isEmployeeAppraisalForm
    && (appraisalData.appraisalStatusStage === 2
      || appraisalData.appraisalStatusStage === 6);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const buttonSx = (baseStyle: any) => ({
    ...baseStyle,
    fontSize: buttonFontSize,
    ...buttonSpacing
  });

  const renderButtons = () => {
    switch (appraisalData.appraisalStatusStage) {
      case 1:
      case 5:
        return (
          <ContainedButton
            sx={buttonSx(headerButtonStyles.submitButton)}
            onClick={onSubmitToAppraiser}
          >
            Submit to Manager
          </ContainedButton>
        );
      case 2:
        if (isEmployeeAppraisalForm) {
          return (
            <Box sx={headerButtonStyles.buttonGroup}>
              <ContainedButton
                sx={buttonSx(headerButtonStyles.rejectButton)}
                onClick={onRejectClick}
              >
                Reject
              </ContainedButton>
              <ContainedButton
                sx={buttonSx(headerButtonStyles.approveButton)}
                onClick={onApproveClick}
              >
                Approve
              </ContainedButton>
            </Box>
          );
        }
        return null;
      case 6:
        if (isEmployeeAppraisalForm) {
          return (
            <Box sx={headerButtonStyles.buttonGroup}>
              {(nextQuarterForApproval?.reviewPeriodId) ? (
                <>
                  <ContainedButton
                    sx={buttonSx(headerButtonStyles.approveButton)}
                    onClick={onQuarterApproveClick}
                  >
                    Submit
                    {' '}
                    {nextQuarterForApproval?.periodName}
                    {' '}
                    Ratings
                  </ContainedButton>

                  {isMainAppraiser && (
                    <ContainedButton
                      sx={buttonSx(headerButtonStyles.submitButton)}
                      onClick={onShareAppraisalModal}
                    >
                      Share Appraisal
                    </ContainedButton>
                  )}
                </>
              ) : (
                <ContainedButton
                  sx={buttonSx(headerButtonStyles.approveButton)}
                  onClick={onApproveClick}
                >
                  Submit Annual Ratings
                </ContainedButton>
              )}
            </Box>
          );
        }
        if (isSharedEmployeeAppraisalForm && nextQuarterForApproval?.reviewPeriodId) {
          return (
            <Box sx={headerButtonStyles.buttonGroup}>
              <ContainedButton
                sx={buttonSx(headerButtonStyles.approveButton)}
                disabled={isAtLeastOneFeedbackGiven}
                onClick={() => onShareRatingsClick(true)}
              >
                Skip Feedback
              </ContainedButton>
              <ContainedButton
                sx={buttonSx(headerButtonStyles.shareButton)}
                disabled={!isAtLeastOneFeedbackGiven}
                onClick={() => onShareRatingsClick()}
              >
                Share
                {' '}
                {nextQuarterForApproval?.periodName}
                {' '}
                Ratings
              </ContainedButton>
            </Box>
          );
        }
        return null;
      case 3:
        return (
          <Box sx={headerButtonStyles.buttonGroup}>
            <ContainedButton
              sx={buttonSx(headerButtonStyles.rejectButton)}
              onClick={onRejectClick}
              disabled={!isCompetencyUpdatedForResubmit}
            >
              Resubmit to Manager
            </ContainedButton>

            <ContainedButton
              sx={buttonSx(headerButtonStyles.approveButton)}
              onClick={onApproveClick}
              disabled={isCompetencyUpdatedForResubmit}
            >
              Accept
            </ContainedButton>
          </Box>
        );
      case 4:
        return (
          <ContainedButton
            sx={buttonSx(headerButtonStyles.startRatingButton)}
            onClick={onStartSelfRating}
          >
            Start Self-Rating
          </ContainedButton>
        );
      default:
        return null;
    }
  };

  let contentToRender: React.JSX.Element | null = null;

  if (!isEmployeeAppraisalForm || showManagerActions) {
    contentToRender = renderButtons();
  }

  return (
    <Box sx={headerButtonStyles.buttonContainer}>
      {contentToRender}
    </Box>
  );
}

export default GoalsHeaderActionsButtons;
