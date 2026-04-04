import { Box, Typography } from "@mui/material";
import CustomTable from "@/common/customTable/CustomTable";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";

import CareerTimeline from "./components/CareerTimeline";
import { careerGoalCyclesStyles } from "./goalCycles.styles";
import useCareerGoalsCyclesData from "./goalCycles.hooks";
import { GOAL_CYCLES_TABLE_HEADERS, SELF_GOALS_LIST_FIELDS } from "./goalCycles.constants";

function GoalCyclesIndex() {
  const {
    employeeId,
    employeeName,
    careerHistory,
    empAllAppraisalRequests,
    handleCellClick,
    isNavigateDisabled
  } = useCareerGoalsCyclesData();

  const responsiveFontSize = useResponsiveFontSizes("0.8em");
  return (
    <Box>
      <CustomTable
        data={empAllAppraisalRequests}
        headers={GOAL_CYCLES_TABLE_HEADERS}
        onEdit={() => {}}
        onDelete={() => {}}
        onNavigate={handleCellClick}
        idField="empAppraisalRequestId"
        currentSerial={1}
        isEditDisabled
        isDeleteDisabled
        onCellClick={handleCellClick}
        clickableFields={[SELF_GOALS_LIST_FIELDS.CYCLE_NAME]}
        isNavigateDisabled={isNavigateDisabled}
      />
      <Typography variant="h5" sx={{ ...careerGoalCyclesStyles.timelineHeaderTypography, fontSize: responsiveFontSize }}>
        {employeeId ? `${employeeName} Career Timeline` : "Career Timeline"}
      </Typography>
      <Box sx={{ ...careerGoalCyclesStyles.timelineContainer, fontSize: responsiveFontSize }}>
        <CareerTimeline timelineData={careerHistory} />
      </Box>
    </Box>
  );
}

export default GoalCyclesIndex;
