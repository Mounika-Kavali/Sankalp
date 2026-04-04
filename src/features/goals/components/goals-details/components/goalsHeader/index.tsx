import { Box } from "@mui/material";
import HeaderInfoItem from "@/components/HeaderInfoItem";

import SharePerformanceModal from "../SharePerformanceModal";
import GoalsHeaderActionsButtons from "./components/GoalsActionButtons";
import { GoalsHeaderProps } from "./goalsHeader.types";
import useGoalsHeaderLogic from "./goalsHeader.hooks";
import { headerIndexStyles } from "./goalsHeader.styles";

export default function GoalsHeaderIndex(props: Readonly<GoalsHeaderProps>) {
  const {
    isEmployeeAppraisalForm,
    isSharedEmployeeAppraisalForm,
    empSelectedAppraisalData,
    isMainAppraiser,
    isShareModalOpen,
    handleShareAppraisalModal,
    info
  } = useGoalsHeaderLogic();

  return (
    <Box sx={headerIndexStyles.container}>
      <Box sx={headerIndexStyles.topBar}>
        <Box sx={headerIndexStyles.infoContainer}>
          {Object.entries(info).map(([label, value]) => (
            <HeaderInfoItem key={label} label={label} value={value} />
          ))}
        </Box>

        <GoalsHeaderActionsButtons
          {...props}
          appraisalData={empSelectedAppraisalData}
          isEmployeeAppraisalForm={isEmployeeAppraisalForm}
          isSharedEmployeeAppraisalForm={isSharedEmployeeAppraisalForm}
          isMainAppraiser={isMainAppraiser}
          onShareAppraisalModal={handleShareAppraisalModal}
        />

        {isShareModalOpen && (
          <SharePerformanceModal
            open={isShareModalOpen}
            onClose={handleShareAppraisalModal}
            currentReviewPeriodId={props?.nextQuarterForApproval?.reviewPeriodId ?? ''}
          />
        )}
      </Box>
    </Box>
  );
}
